import { denyAccess, mime, type ContentEnv } from "../_lib/admin-content";
import { getMetricsKV } from "../_lib/auth";
import { database } from "../_lib/studio";
import { onRequestGet as totals } from "./metrics";
import { onRequestGet as stats } from "../metrics/stats";
import { onRequestGet as sessions } from "../metrics/online-list";
import { onRequestPost as event } from "../metrics/event";
import { onRequest as health } from "../kv-health";

const events = new Map([
  ["admin_test", "lobby"],
  ["admin_tool_click", "site"],
  ["admin_ping_lobby", "lobby"],
]);

function reply(data: Record<string, unknown>, status = 200) {
  return Response.json({ ok: status === 200, ...data }, {
    status,
    headers: { "Cache-Control": "private, no-store", "Vary": "Cookie" },
  });
}

// Keep raw IDs (which can include IPs) out of this dashboard response.
function mask(id: string) {
  return id.length > 10 ? id.slice(0, 4) + "…" + id.slice(-4) : id.length > 4 ? "•••" + id.slice(-2) : "•••";
}

type InsightEnv = ContentEnv & { BC_METRICS_KV?: KVNamespace };

type Check = "readable" | "missing" | "unavailable" | "bundled" | "unsigned";

// Run independently. A failed or slow service should not hide the others.
// Nothing returned by the storage providers is sent to the client.
async function check<T>(binding: T | null | undefined, read: (value: T) => Promise<Check>): Promise<Check> {
  if (!binding) return "missing";
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const limit = new Promise<Check>(resolve => {
      timer = setTimeout(() => resolve("unavailable"), 4000);
    });
    return await Promise.race([read(binding), limit]);
  } catch {
    return "unavailable";
  } finally {
    clearTimeout(timer);
  }
}

async function schema(db: D1Database, sql: string): Promise<Check> {
  // Check every column used by the module without loading any user data.
  const result = await db.prepare(sql).all();
  return result.success && Array.isArray(result.results) ? "readable" : "unavailable";
}

async function connections(env: InsightEnv) {
  const kv = getMetricsKV(env);
  const listing = (prefix: string) => check(kv, async store => {
    const page = await store.list({ prefix, limit: 1 });
    return Array.isArray(page.keys) ? "readable" : "unavailable";
  });
  const [content, studio, media, copies, metrics] = await Promise.all([
    check(env.DB, db => schema(db, "SELECT id, kind, title, data, status, updated_at FROM blocks LIMIT 0")),
    check(database(env), async db => {
      const result = await db.prepare(
        "SELECT 1 FROM sqlite_master WHERE type='table' AND name='bc_studio_projects'"
      ).first();
      // studioRead serves the bundled editions until the first project is saved.
      if (result === null) return "bundled";
      return schema(db,
        "SELECT id,title,summary,kind,year,url,cover,phone,published,revision,changed FROM bc_studio_projects LIMIT 0"
      );
    }),
    check(env.MEDIA, async bucket => {
      // A successful HEAD for a non-existent object returns null. No test file is uploaded.
      await bucket.head("admin-read-check");
      return env.UPLOAD_SECRET?.trim() ? "readable" : "unsigned";
    }),
    listing("s:"),
    listing("o:"),
  ]);
  return reply({ connections: { content, studio, media, copies, metrics } });
}

export const onRequest: PagesFunction<InsightEnv> = async (ctx) => {
  const { request, env } = ctx;
  const denied = await denyAccess(request, env);
  if (denied) return denied;
  const url = new URL(request.url);
  const origin = request.headers.get("Origin");
  if ((origin && origin !== url.origin) || request.headers.get("Sec-Fetch-Site") === "cross-site") {
    return reply({}, 403);
  }
  const healthAvailable = Boolean(env.BC_METRICS_KV);
  try {
    if (request.method === "POST") {
      if (mime(request) !== "application/json") return reply({}, 415);
      const body = await request.json<{ action?: string }>().catch(() => null);
      const action = body?.action ?? "";
      // The original diagnostic writes a short-lived key to a separate binding.
      if (action === "health") {
        if (!env.BC_METRICS_KV) return reply({ healthAvailable }, 503);
        const response = await health({ ...ctx, env: { ...env, BC_METRICS_KV: env.BC_METRICS_KV } });
        const result = await response.json<{ ok: boolean }>();
        return reply({ healthAvailable }, result.ok === true ? 200 : 503);
      }

      const app = events.get(action);
      if (!app) return reply({}, 400);
      if (!getMetricsKV(env)) return reply({ kv: false }, 503);
      const submit = new Request(request.url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ app, name: action, n: 1 }),
      });
      const response = await event({ ...ctx, request: submit });
      const result = await response.json<{ ok: boolean; kv: boolean }>();
      return reply({ kv: result.kv }, result.ok && result.kv ? 200 : 503);
    }

    if (request.method !== "GET") return reply({}, 405);
    const view = url.searchParams.get("view");
    if (view === "connections") return await connections(env);
    if (view !== "live" && view !== "reports") return reply({}, 400);
    if (!getMetricsKV(env)) return reply({ kv: false, online: null, uniqueUtcDay: null, healthAvailable });

    // Fast path for the home tile avoids scanning 24 hourly buckets on each tick.
    if (view === "live") {
      const response = await totals(ctx);
      if (!response.ok) return reply({}, response.status);
      const { online, uniqueUtcDay } = await response.json<{ online: number; uniqueUtcDay: number }>();
      return reply({ kv: true, online, uniqueUtcDay, healthAvailable });
    }
    const [report, list] = await Promise.all([stats(ctx), sessions(ctx)]);
    if (!report.ok || !list.ok) return reply({}, 503);
    const summary = await report.json<{ stats: { onlineTotal: number }; events24h: unknown }>();
    const { online } = await list.json<{ online: Record<"site" | "lobby" | "game", string[]> }>();
    return reply({
      kv: true, healthAvailable, online: summary.stats.onlineTotal,
      stats: summary.stats, events24h: summary.events24h,
      sessions: { site: online.site.map(mask), lobby: online.lobby.map(mask), game: online.game.map(mask) },
    });
  } catch {
    return reply({}, 503);
  }
};
