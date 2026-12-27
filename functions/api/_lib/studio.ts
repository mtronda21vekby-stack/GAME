import { editions, publicUrl, type Project } from "../../../apps/site/src/studio/model";
import type { Env } from "./auth";

export type StudioEnv = Env & { LEADERBOARD_DB?: D1Database; DB?: D1Database; STUDIO_DB?: D1Database };
type Row = Omit<Project, "published" | "cover" | "phone"> & { published: number; has_phone: number };

const headers = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", "X-Robots-Tag": "noindex" };
export function result(data: object, status = 200) {
  return Response.json(data, { status, headers });
}
export function fail(status: number, reason: string) {
  return result({ ok: false, reason }, status);
}
export const database = (env: StudioEnv) => env.STUDIO_DB ?? env.DB ?? env.LEADERBOARD_DB;

// Keep the portfolio independent of game tables. No writes on public requests.
async function initialized(db: D1Database) {
  return !!(await db
    .prepare("SELECT 1 FROM sqlite_master WHERE type='table' AND name='bc_studio_projects'")
    .first());
}
export async function init(db: D1Database) {
  const result = await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS bc_studio_projects (
    id TEXT PRIMARY KEY, title TEXT NOT NULL, summary TEXT NOT NULL,
    kind TEXT NOT NULL, year INTEGER NOT NULL, url TEXT NOT NULL,
    cover TEXT, phone TEXT, published INTEGER NOT NULL,
    revision INTEGER NOT NULL, changed INTEGER NOT NULL
  )`
    )
    .run();
  if (!result.success) throw Error("Studio setup failed");
}

export async function studioRead(request: Request, db: D1Database, admin: boolean) {
  const params = new URL(request.url).searchParams;
  const filter = admin ? "" : " AND published=1";
  const initializedDb = await initialized(db);
  if (params.has("cover")) {
    const id = params.get("cover") || "";
    if (!initializedDb || !/^[0-9a-f-]{36}$/.test(id)) return fail(404, "missing");
    const column = params.get("size") === "phone" ? "phone" : "cover";
    const row = await db
      .prepare("SELECT " + column + " AS image FROM bc_studio_projects WHERE id=?1 AND revision=?2" + filter)
      .bind(id, Number(params.get("v")) || 0)
      .first<{ image: string }>();
    if (!row?.image) return fail(404, "missing");
    const raw = atob(row.image);
    const bytes = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
    return new Response(bytes, {
      headers: { ...headers, "Content-Type": "image/jpeg", "Cross-Origin-Resource-Policy": "same-origin" }
    });
  }
  if (!initializedDb) return result({ ok: true, projects: editions });
  // A visibility override for a bundled demo contains only its static metadata.
  const { results: rows } = await db
    .prepare(
      "SELECT id,title,kind,year,summary,url,revision,published,phone IS NOT NULL AS has_phone FROM bc_studio_projects WHERE 1=1" +
        (admin ? "" : " AND (published=1 OR id IN ('blackcrown','forma','phase'))") +
        " ORDER BY changed DESC,id"
    )
    .all<Row>();
  const base = admin ? "/api/admin/studio" : "/api/studio";
  const defaults = editions.map((item) => {
    const row = rows.find((r) => r.id === item.id);
    return row ? { ...item, published: !!row.published, revision: row.revision } : item;
  });
  const custom = rows
    .filter((r) => !editions.some((item) => item.id === r.id))
    .map(({ has_phone, published, ...row }) => {
      const cover = base + "?cover=" + row.id + "&v=" + row.revision;
      return { ...row, published: !!published, cover, phone: has_phone ? cover + "&size=phone" : undefined };
    });
  return result({ ok: true, projects: [...custom, ...defaults].filter((p) => admin || p.published) });
}

function validJpeg(input: unknown) {
  if (
    typeof input !== "string" ||
    input.length < 120 ||
    input.length > 580000 ||
    input.length % 4 ||
    !input.startsWith("/9j/") ||
    !/^[A-Za-z0-9+/]+={0,2}$/.test(input)
  )
    return false;
  const tail = atob(input.slice(-8));
  return tail.endsWith("\xff\xd9");
}

export async function studioWrite(request: Request, db: D1Database) {
  const origin = request.headers.get("origin");
  if (origin !== new URL(request.url).origin || request.headers.get("sec-fetch-site") === "cross-site")
    return fail(403, "origin");
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") return fail(415, "json");
  if (Number(request.headers.get("content-length")) > 1200000) return fail(413, "image");
  const text = await request.text();
  if (text.length > 1200000) return fail(413, "image");
  let data: Record<string, unknown>;
  try {
    data = JSON.parse(text);
  } catch {
    return fail(400, "json");
  }
  if (!data || typeof data !== "object") return fail(400, "json");
  const { id, revision, published, action, kind, year, cover, phone } = data;
  if (typeof id !== "string" || typeof revision !== "number" || !Number.isSafeInteger(revision) || revision < 0)
    return fail(400, "invalid");
  const builtin = editions.find((p) => p.id === id);
  if (id && !builtin && !/^[0-9a-f-]{36}$/.test(id)) return fail(400, "invalid");
  const conflict = () => fail(409, "changed");
  const done = (projectId: string) => result({ ok: true, id: projectId });
  if (action === "delete") {
    if (builtin || !id || !revision) return fail(400, "invalid");
    await init(db);
    const removed = await db
      .prepare("DELETE FROM bc_studio_projects WHERE id=?1 AND revision=?2")
      .bind(id, revision)
      .run();
    return removed.meta.changes === 1 ? done(id) : conflict();
  }
  if (action !== "save" || typeof published !== "boolean") return fail(400, "invalid");
  const now = Date.now();
  if (builtin) {
    await init(db);
    const saved =
      revision === 0
        ? await db
            .prepare(
              "INSERT OR IGNORE INTO bc_studio_projects (id,title,summary,kind,year,url,published,revision,changed) VALUES(?,?,?,?,?,?,?,1,?)"
            )
            .bind(
              id,
              builtin.title,
              builtin.summary,
              builtin.kind,
              builtin.year,
              builtin.url,
              Number(published),
              now
            )
            .run()
        : await db
            .prepare(
              "UPDATE bc_studio_projects SET published=?,revision=revision+1,changed=? WHERE id=? AND revision=?"
            )
            .bind(Number(published), now, id, revision)
            .run();
    return saved.meta.changes === 1 ? done(id) : conflict();
  }
  const title = typeof data.title === "string" ? data.title.trim() : "";
  const summary = typeof data.summary === "string" ? data.summary.trim() : "";
  const url = typeof data.url === "string" ? publicUrl(data.url.trim()) : "";
  if (
    !title ||
    title.length > 56 ||
    !summary ||
    summary.length > 220 ||
    !url ||
    url.length > 1200 ||
    (kind !== "site" && kind !== "template") ||
    typeof year !== "number" ||
    !Number.isInteger(year) ||
    year < 1990 ||
    year > 2100 ||
    !!id !== !!revision
  )
    return fail(400, "fields");
  if ((!id || cover !== undefined) && !validJpeg(cover)) return fail(400, "image");
  if (phone !== undefined && phone !== null && !validJpeg(phone)) return fail(400, "image");
  await init(db);
  if (!id) {
    const newId = crypto.randomUUID();
    await db
      .prepare(
        "INSERT INTO bc_studio_projects (id,title,summary,kind,year,url,cover,phone,published,revision,changed) VALUES(?,?,?,?,?,?,?,?,?,1,?)"
      )
      .bind(newId, title, summary, kind, year, url, cover, phone ?? null, Number(published), now)
      .run();
    return done(newId);
  }
  const updated = await db
    .prepare(
      `UPDATE bc_studio_projects SET title=?,summary=?,kind=?,year=?,url=?,
    cover=COALESCE(?,cover),phone=CASE WHEN ?=1 THEN ? ELSE phone END,
    published=?,revision=revision+1,changed=? WHERE id=? AND revision=?`
    )
    .bind(
      title,
      summary,
      kind,
      year,
      url,
      cover ?? null,
      Number(phone !== undefined),
      phone ?? null,
      Number(published),
      now,
      id,
      revision
    )
    .run();
  return updated.meta.changes === 1 ? done(id) : conflict();
}
