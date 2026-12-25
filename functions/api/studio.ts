import { database, fail, studioRead, type StudioEnv } from "./_lib/studio";

export const onRequestGet: PagesFunction<StudioEnv> = async ({ request, env }) => {
  const db = database(env);
  if (!db) return fail(503, "unavailable");
  try {
    return await studioRead(request, db, false);
  } catch {
    return fail(503, "unavailable");
  }
};
