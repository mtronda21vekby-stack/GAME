import { getAdminPassword, getAdminSecret, verifyAdmin, type Env } from "./auth";

export type ContentEnv = Env & {
  DB?: D1Database;
  MEDIA?: R2Bucket;
  UPLOAD_SECRET?: string;
};

export function reply(value: object, status = 200) {
  return Response.json(value, { status, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
}

export function unavailable() {
  return reply({ error: "Unavailable" }, 503);
}

// Same signed, expiring bc_admin cookie as /api/admin/login and /api/admin/session.
// No secondary auth path for the obsolete two-part cookie.
export async function denyAccess(request: Request, env: ContentEnv) {
  if (!getAdminPassword(env) || !getAdminSecret(env)) return unavailable();
  const valid = await verifyAdmin(request, env).catch(() => false);
  if (!valid) return reply({ error: "Unauthorized" }, 401);
  if (request.method !== "GET" && (
    request.headers.get("Origin") !== new URL(request.url).origin ||
    request.headers.get("Sec-Fetch-Site") === "cross-site"
  )) return reply({ error: "Forbidden" }, 403);
  return null;
}

export function mime(request: Request) {
  return request.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase();
}

// Media is served on the site origin. Never sign active document types or
// let a client-supplied extension select how the returned URL is handled.
export const mediaExtensions = new Map([
  ["image/jpeg", "jpg"], ["image/png", "png"], ["image/webp", "webp"], ["image/gif", "gif"],
  ["image/avif", "avif"], ["image/heic", "heic"], ["image/heif", "heif"],
  ["video/mp4", "mp4"], ["video/webm", "webm"], ["video/quicktime", "mov"], ["video/ogg", "ogv"],
  ["audio/mpeg", "mp3"], ["audio/mp4", "m4a"], ["audio/x-m4a", "m4a"], ["audio/aac", "aac"],
  ["audio/ogg", "ogg"], ["audio/wav", "wav"], ["audio/x-wav", "wav"],
  ["audio/webm", "webm"], ["audio/flac", "flac"]
]);
