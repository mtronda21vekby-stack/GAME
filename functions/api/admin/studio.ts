import { getAdminPassword, getAdminSecret, verifyAdmin } from "../_lib/auth";
import { database, fail, studioRead, studioWrite, type StudioEnv } from "../_lib/studio";

export const onRequest: PagesFunction<StudioEnv> = async ({ request, env }) => {
  if (!getAdminPassword(env) || !getAdminSecret(env)) return fail(503, "not_configured");
  try {
    if (!(await verifyAdmin(request, env))) return fail(401, "unauthorized");
  } catch {
    return fail(401, "unauthorized");
  }
  const db = database(env);
  if (!db) return fail(503, "unavailable");
  try {
    if (request.method === "GET") return await studioRead(request, db, true);
    if (request.method === "POST") return await studioWrite(request, db);
    return fail(405, "method");
  } catch {
    return fail(503, "unavailable");
  }
};
