import type { Env } from "../_lib/auth";
import { denyAccess, reply } from "../_lib/admin-content";
import { presenceStats } from "../_lib/presence";

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const denied = await denyAccess(request, env);
  if (denied) return reply({ ok: false }, denied.status);
  return reply({ ok: true, ...presenceStats() });
};
