import { hmacSha256Base64Url } from "../../_lib/crypto";
import type { Env } from "./auth";

// The previous browser client inherited no-referrer. Its Origin may be
// "null"; allow that only when Fetch Metadata identifies our own origin.
export function sameSiteSessionRequest(request: Request) {
  const site = request.headers.get("Sec-Fetch-Site");
  if (site !== null && site !== "same-origin") return false;
  const origin = request.headers.get("Origin");
  return origin === new URL(request.url).origin || (site === "same-origin" && (!origin || origin === "null")) ||
    (origin === null && site === null && !request.cf);
}

export function sessionReply(status: number, reason?: string, extra: Record<string, string> = {}) {
  return Response.json({ ok: status === 200, reason }, { status, headers: {
    "Cache-Control": "private, no-store",
    "Vary": "Origin, Sec-Fetch-Site, Cookie",
    "X-Content-Type-Options": "nosniff",
    ...extra,
  } });
}

const windowSeconds = 300;
const maxAttempts = 10;
const local = new Map<string, number>();
let localWindow = -1;

// One atomic reservation, including simultaneous sign-ins on different
// isolates. The primary key also indexes the bounded expiry sweep.
async function reserve(db: D1Database, slot: number, client: string) {
  const run = () => db.batch<{ attempts: number }>([
    db.prepare(`INSERT INTO bc_admin_login_windows(slot,client,attempts) VALUES(?,?,1)
      ON CONFLICT(slot,client) DO UPDATE SET attempts=MIN(attempts+1,?) RETURNING attempts`)
      .bind(slot, client, maxAttempts + 1),
    db.prepare(`DELETE FROM bc_admin_login_windows WHERE rowid IN
      (SELECT rowid FROM bc_admin_login_windows WHERE slot < ? LIMIT 16)`).bind(slot),
  ]);
  try {
    return await run();
  } catch (err) {
    // Only retry if the table is missing. Never double-charge after a timeout.
    if (!(err instanceof Error) || !/no such table: (?:main\.)?bc_admin_login_windows\b/i.test(err.message)) throw err;
    await db.prepare(`CREATE TABLE IF NOT EXISTS bc_admin_login_windows (
      slot INTEGER NOT NULL, client TEXT NOT NULL, attempts INTEGER NOT NULL,
      PRIMARY KEY (slot,client)
    )`).run();
    return run();
  }
}

export async function loginRetryAfter(request: Request, env: Env, secret: string): Promise<number> {
  const now = Math.floor(Date.now() / 1000);
  const slot = Math.floor(now / windowSeconds);
  const retry = windowSeconds - now % windowSeconds;
  // Only use Cloudflare's client header for throttling. The address is
  // neither persisted nor logged. Each window has unrelated identifiers.
  const ip = request.headers.get("CF-Connecting-IP");
  const client = await hmacSha256Base64Url(secret, "BLACKCROWN/login/v1/" + slot + "/" + (ip || "unknown"));
  if (localWindow !== slot) {
    local.clear();
    localWindow = slot;
  }
  const used = local.get(client) || 0;
  if (used >= maxAttempts) return retry;
  if (!used && local.size >= 512) local.delete(local.keys().next().value!);
  local.set(client, used + 1);

  const db = env.BC_ADMIN_STORAGE === "d1" && ip ? env.LEADERBOARD_DB : null;
  if (db) {
    let timeout: ReturnType<typeof setTimeout> | undefined;
    try {
      const result = await Promise.race([
        reserve(db, slot, client),
        new Promise<null>(resolve => { timeout = setTimeout(() => resolve(null), 2000); }),
      ]);
      const total = result?.[0]?.results?.[0]?.attempts;
      if (total !== undefined && total > maxAttempts) {
        if (localWindow === slot && local.has(client)) local.set(client, maxAttempts);
        return retry;
      }
    } catch {
      // A D1 outage must not lock the administrator out of recovery.
      // The bounded per-isolate limit above still applies.
    } finally {
      clearTimeout(timeout);
    }
  }
  return 0;
}
