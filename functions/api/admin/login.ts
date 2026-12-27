import { getAdminPassword, getAdminSecret, setCookie, signAdminToken, type Env } from "../_lib/auth";
import { loginRetryAfter, sameSiteSessionRequest, sessionReply } from "../_lib/admin-login";
import { timingSafeEqual } from "../../_lib/crypto";

const maxBytes = 8 * 1024;
const lifetime = 24 * 60 * 60;

// Bound chunked requests too. Never materialize an unbounded login body.
async function readPassword(request: Request) {
  if (Number(request.headers.get("Content-Length")) > maxBytes) return sessionReply(413, "too_large");
  const source = request.body?.getReader();
  if (!source) return sessionReply(400, "invalid");
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let length = 0;
  let text = "";
  try {
    while (true) {
      const { done, value } = await source.read();
      if (done) break;
      length += value.byteLength;
      if (length > maxBytes) {
        await source.cancel();
        return sessionReply(413, "too_large");
      }
      text += decoder.decode(value, { stream: true });
    }
    const data = JSON.parse(text + decoder.decode());
    return typeof data?.password === "string" ? data.password : sessionReply(400, "invalid");
  } catch {
    return sessionReply(400, "invalid");
  } finally {
    source.releaseLock();
  }
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!sameSiteSessionRequest(request)) return sessionReply(403, "forbidden");
  if ((request.headers.has("Origin") || request.headers.has("Sec-Fetch-Site")) &&
      request.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return sessionReply(415, "json");
  }
  const expected = getAdminPassword(env);
  const secret = getAdminSecret(env);
  if (!expected || !secret) return sessionReply(503, "not_configured");

  const password = await readPassword(request);
  if (typeof password !== "string") return password;
  const retry = await loginRetryAfter(request, env, secret);
  if (retry) return sessionReply(429, "rate_limited", { "Retry-After": String(retry) });
  if (!password || !timingSafeEqual(password, expected) || password !== expected) {
    return sessionReply(401, "bad_password");
  }
  const token = await signAdminToken(env, lifetime);
  if (!token) return sessionReply(503, "token_failed");
  return sessionReply(200, undefined, { "Set-Cookie": setCookie("bc_admin", token, { maxAgeSec: lifetime }) });
};
