import { clearCookie, type Env } from "../_lib/auth";
import { sameSiteSessionRequest, sessionReply } from "../_lib/admin-login";

export const onRequestPost: PagesFunction<Env> = async ({ request }) => {
  if (!sameSiteSessionRequest(request)) return sessionReply(403, "forbidden");
  return sessionReply(200, undefined, { "Set-Cookie": clearCookie("bc_admin") });
};
