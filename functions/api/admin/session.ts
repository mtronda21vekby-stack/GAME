// functions/api/admin/session.ts
import { type Env, getAdminPassword, getAdminSecret, verifyAdmin } from "../_lib/auth";

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const headers = { "Cache-Control": "private, no-store", Vary: "Cookie" };
  // Match /login and /studio. A valid old cookie must not unlock a disabled panel.
  if (!getAdminPassword(env) || !getAdminSecret(env)) {
    return Response.json({ ok: false, reason: "not_configured" }, { status: 503, headers });
  }
  const ok = await verifyAdmin(request, env).catch(() => false);
  return Response.json({ ok }, { status: ok ? 200 : 401, headers });
};
