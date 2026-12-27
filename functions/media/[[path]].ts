import { readMedia } from "../api/_lib/admin-media";
import { type ContentEnv, unavailable } from "../api/_lib/admin-content";

export const onRequest: PagesFunction<ContentEnv> = async (ctx) => {
  // The game reels ship with the site. Let Pages serve the original files,
  // including WebKit's byte-range probes, before resolving uploaded media.
  if (/^\/media\/game-previews\/[a-z0-9-]+\.webm$/.test(new URL(ctx.request.url).pathname)) {
    return ctx.next();
  }
  const key = ctx.params.path;
  if (!key) return new Response("Not Found", { status: 404 });

  if (!["GET", "HEAD"].includes(ctx.request.method)) return new Response(null, { status: 405 });
  try {
    const uploaded = await readMedia(ctx.env, String(key), ctx.request);
    if (uploaded) return uploaded;
  } catch {
    return unavailable();
  }
  if (!ctx.env.MEDIA) return new Response("Not Found", { status: 404 });
  const obj = await ctx.env.MEDIA.get(String(key));
  if (!obj) return new Response("Not Found", { status: 404 });

  const headers = new Headers();
  obj.writeHttpMetadata(headers);
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("etag", obj.httpEtag);
  headers.set("cache-control", "public, max-age=31536000, immutable");

  return new Response(obj.body, { headers });
};
