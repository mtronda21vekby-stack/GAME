import { getMetricsKV, type Env } from "./auth";

const apps = ["site", "lobby", "game"] as const;
type Area = typeof apps[number];
type Action = "ping" | "heartbeat" | "unique" | "event";
const publicEvents = new Set(["site_window_error", "site_unhandled_rejection", "upload_media"]);
const adminEvents = new Map([["admin_test", "lobby"], ["admin_tool_click", "site"], ["admin_ping_lobby", "lobby"]]);

// Use the existing binding only when explicitly enabled. Neither a failed
// KV operation nor connecting this module can move any other KV consumer.
export function telemetryDb(env: Env): D1Database | null {
  return env.BC_ADMIN_STORAGE === "d1" && !getMetricsKV(env) ? (env.LEADERBOARD_DB ?? null) : null;
}

function clock() {
  const now = Math.floor(Date.now() / 1000);
  return { now, day: Math.floor(now / 86400), hour: Math.floor(now / 3600) };
}

async function batch(db: D1Database, statements: D1PreparedStatement[]) {
  const result = await db.batch<Record<string, unknown>>(statements);
  if (result.length !== statements.length || result.some(r => !r.success || !Array.isArray(r.results)))
    throw Error("Telemetry unavailable");
  return result;
}

export async function prepareTelemetry(db: D1Database): Promise<void> {
  await batch(db, [
    db.prepare(`CREATE TABLE IF NOT EXISTS bc_admin_presence (
      utc_day INTEGER NOT NULL, app TEXT NOT NULL, visitor TEXT NOT NULL,
      active_until INTEGER NOT NULL, counted INTEGER NOT NULL,
      PRIMARY KEY (utc_day, app, visitor)
    )`),
    db.prepare(`CREATE TABLE IF NOT EXISTS bc_admin_events (
      utc_hour INTEGER NOT NULL, app TEXT NOT NULL, name TEXT NOT NULL, hits INTEGER NOT NULL,
      PRIMARY KEY (utc_hour, app, name)
    )`),
  ]);
}

export async function checkTelemetry(db: D1Database): Promise<boolean> {
  try {
    await batch(db, [
      db.prepare("SELECT utc_day,app,visitor,active_until,counted FROM bc_admin_presence LIMIT 0"),
      db.prepare("SELECT utc_hour,app,name,hits FROM bc_admin_events LIMIT 0"),
    ]);
    return true;
  } catch {
    return false;
  }
}

export async function probeTelemetry(db: D1Database): Promise<boolean> {
  // The probe is outside every reporting window. One transaction leaves
  // no committed probe row even if reading or deleting fails.
  const id = crypto.randomUUID();
  try {
    const [, read, remove] = await batch(db, [
      db.prepare("INSERT INTO bc_admin_presence(utc_day,app,visitor,active_until,counted) VALUES(-1,'probe',?,0,0)").bind(id),
      db.prepare("SELECT visitor FROM bc_admin_presence WHERE utc_day=-1 AND app='probe' AND visitor=?").bind(id),
      db.prepare("DELETE FROM bc_admin_presence WHERE utc_day=-1 AND app='probe' AND visitor=?").bind(id),
    ]);
    return read.results[0]?.visitor === id && remove.meta.changes === 1;
  } catch {
    return false;
  }
}

async function write(db: D1Database, statements: () => D1PreparedStatement[], time: ReturnType<typeof clock>) {
  // Retire a bounded number of old records per write. The leading primary
  // key columns also make the expiry lookups efficient when nothing is due.
  const queries = () => [
    ...statements(),
    db.prepare(`DELETE FROM bc_admin_presence WHERE rowid IN
      (SELECT rowid FROM bc_admin_presence WHERE utc_day < ? LIMIT 32)`).bind(time.day),
    db.prepare(`DELETE FROM bc_admin_events WHERE rowid IN
      (SELECT rowid FROM bc_admin_events WHERE utc_hour < ? LIMIT 32)`).bind(time.hour - 23),
  ];
  try {
    return await batch(db, queries());
  } catch (error) {
    // No DDL on reads or routine writes. D1 rolls back the entire failed
    // batch, so a first visit may initialize and retry once, never on timeout.
    if (!(error instanceof Error) || !/no such table: (?:main\.)?bc_admin_(?:presence|events)\b/i.test(error.message))
      throw error;
    await prepareTelemetry(db);
    return batch(db, queries());
  }
}

async function addEvent(db: D1Database, app: string, name: string, n: number) {
  const time = clock();
  await write(db, () => [
    db.prepare(`INSERT INTO bc_admin_events(utc_hour,app,name,hits) VALUES(?,?,?,?)
      ON CONFLICT(utc_hour,app,name) DO UPDATE SET hits=MIN(hits+excluded.hits,2147483647)`)
      .bind(time.hour, app, name, n),
  ], time);
}

export async function recordAdminEvent(db: D1Database, app: string, name: string): Promise<void> {
  if (adminEvents.get(name) !== app) throw Error("Unknown admin event");
  await addEvent(db, app, name, 1);
}

export async function readTelemetry(db: D1Database, detailed: boolean) {
  const { day, now, hour } = clock();
  const statements = [
    db.prepare(`SELECT app, SUM(active_until > ?) AS live, SUM(counted) AS visitors
      FROM bc_admin_presence WHERE utc_day=? GROUP BY app`).bind(now, day),
  ];
  if (detailed) {
    statements.push(
      db.prepare(`SELECT app,name,SUM(hits) AS hits FROM bc_admin_events
        WHERE utc_hour BETWEEN ? AND ? GROUP BY app,name`).bind(hour - 23, hour),
      ...apps.map(app => db.prepare(`SELECT substr(visitor,1,4) || '…' || substr(visitor,-4) AS label
        FROM bc_admin_presence WHERE utc_day=? AND app=? AND active_until>?
        ORDER BY active_until DESC LIMIT 200`).bind(day, app, now)),
    );
  }
  const [counts, events, ...lists] = await batch(db, statements);
  const online = { site: 0, lobby: 0, game: 0 };
  const uniqueDay = { ...online };
  for (const row of counts.results) {
    const app = row.app as Area;
    if (!apps.includes(app)) continue;
    online[app] = Number(row.live);
    uniqueDay[app] = Number(row.visitors);
  }
  const onlineTotal = online.site + online.lobby + online.game;
  const uniqueDayTotal = uniqueDay.site + uniqueDay.lobby + uniqueDay.game;
  const totals = { online: onlineTotal, uniqueUtcDay: uniqueDayTotal };
  if (!detailed) return totals;

  const byApp: Record<Area, Record<string, number>> = { site: {}, lobby: {}, game: {} };
  const total: Record<string, number> = {};
  for (const row of events.results) {
    const app = row.app as Area;
    const name = String(row.name);
    if (!apps.includes(app) || !(publicEvents.has(name) || adminEvents.get(name) === app)) continue;
    byApp[app][name] = Number(row.hits);
    total[name] = (total[name] ?? 0) + Number(row.hits);
  }
  const sessions: Record<Area, string[]> = { site: [], lobby: [], game: [] };
  apps.forEach((app, i) => { sessions[app] = lists[i].results.map(r => String(r.label)); });
  return {
    ...totals,
    stats: { kv: false, provider: "D1", online, uniqueDay, onlineTotal, uniqueDayTotal },
    events24h: { kv: false, provider: "D1", byApp, total },
    sessions,
  };
}

async function dailyVisitor(day: number, app: Area, id: string) {
  const bytes = new TextEncoder().encode(`bc:telemetry:v1/${day}/${app}/${id}`);
  const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  return Array.from(hash.subarray(0, 16), byte => byte.toString(16).padStart(2, "0")).join("");
}

const reply = (body: object, status = 200) =>
  Response.json({ ok: status === 200, ...body }, { status, headers: { "Cache-Control": "no-store" } });

async function payload(request: Request): Promise<Record<string, unknown> | null> {
  const source = request.body?.getReader();
  if (!source) return null;
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let length = 0;
  let text = "";
  try {
    while (true) {
      const { value, done } = await source.read();
      if (done) break;
      length += value.byteLength;
      if (length > 1024) {
        await source.cancel();
        return null;
      }
      text += decoder.decode(value, { stream: true });
    }
    const parsed = JSON.parse(text + decoder.decode());
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  } finally {
    source.releaseLock();
  }
}

export function telemetryPost(action: Action): PagesFunction<Env> {
  return async ({ request, env }) => {
    if (request.method !== "POST") return reply({}, 405);
    const url = new URL(request.url);
    const origin = request.headers.get("Origin");
    if ((origin !== null && origin !== url.origin) || request.headers.get("Sec-Fetch-Site") === "cross-site")
      return reply({}, 403);
    if (request.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase() !== "application/json")
      return reply({}, 415);
    if (Number(request.headers.get("Content-Length")) > 1024) return reply({}, 413);
    const body = await payload(request);
    if (!body) return reply({}, 400);
    const area = action === "ping" ? body.area : body.app;
    if (area !== "site" && area !== "game" && area !== "lobby") return reply({}, 400);

    const kv = getMetricsKV(env);
    const db = telemetryDb(env);
    if (!db && !kv) return reply({ kv: false });
    const provider = db ? { kv: false, provider: "D1" } : { kv: true };
    try {
      if (action === "event") {
        const { name, n = 1 } = body;
        // Only the authenticated insights handler dispatches admin events.
        if (typeof name !== "string") return reply({}, 400);
        const internal = kv && url.pathname === "/api/admin/insights" && adminEvents.get(name) === area;
        if ((!internal && !publicEvents.has(name)) ||
            typeof n !== "number" || !Number.isSafeInteger(n) || n < 1 || n > 10) return reply({}, 400);
        if (db) await addEvent(db, area, name, n);
        else if (kv) {
          const hour = new Date().toISOString().slice(0, 13).replace("T", "-");
          const key = `e:${hour}:${area}:${name}`;
          const current = Number(await kv.get(key)) || 0;
          await kv.put(key, String(current + n), { expirationTtl: 26 * 3600 });
        }
        return reply(provider);
      }

      const id = action === "ping" ? body.clientId : body.user;
      if (typeof id !== "string" || !/^[a-zA-Z0-9_-]{8,128}$/.test(id)) return reply({}, 400);
      const ttl = body.ttl === undefined ? 90 : body.ttl;
      if (typeof ttl !== "number" || !Number.isInteger(ttl) || ttl < 60 || ttl > 180) return reply({}, 400);

      const time = clock();
      const visitor = await dailyVisitor(time.day, area, id);
      let fresh = false;
      if (db) {
        const [before] = await write(db, () => [
          db.prepare("SELECT counted FROM bc_admin_presence WHERE utc_day=? AND app=? AND visitor=?")
            .bind(time.day, area, visitor),
          db.prepare(`INSERT INTO bc_admin_presence(utc_day,app,visitor,active_until,counted) VALUES(?,?,?,?,?)
            ON CONFLICT(utc_day,app,visitor) DO UPDATE SET
            active_until=MAX(active_until,excluded.active_until),counted=MAX(counted,excluded.counted)`)
            .bind(time.day, area, visitor, action === "unique" ? 0 : time.now + ttl, action === "heartbeat" ? 0 : 1),
        ], time);
        fresh = !before.results[0]?.counted;
      } else if (kv) {
        if (action !== "unique") await kv.put(`o:${area}:${visitor}`, "1", { expirationTtl: ttl });
        if (action !== "heartbeat") {
          const key = `u:${new Date(time.now * 1000).toISOString().slice(0, 10)}:${area}:${visitor}`;
          fresh = !(await kv.get(key));
          if (fresh) await kv.put(key, "1", { expirationTtl: 2 * 86400 });
        }
      }
      if (action === "ping") return reply({ ...provider, area, ttl, uniqueNew: fresh });
      if (action === "unique") return reply({ ...provider, isNew: fresh });
      return reply({ ...provider, ttl });
    } catch {
      return reply({ kv: false, reason: "unavailable" }, 503);
    }
  };
}
