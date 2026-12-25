import assert from "node:assert/strict";
import { createHash } from "node:crypto";

// Cloudflare's existing zone-wide JavaScript Detections adds this deferred,
// same-origin bootstrap to HTML. Exact production shape captured from run
// 38333515595 on 2026-10-13; only its request ray and encoded timestamp vary.
// https://developers.cloudflare.com/cloudflare-challenges/challenge-types/javascript-detections/
export const CLOUDFLARE_JSD_TEMPLATE = `<script>(function(){function c(){var b=a.contentDocument||(a.contentWindow&&a.contentWindow.document);if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'__RAY__',t:'__TIME__'};var a=document.createElement('script');a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();</script>`;
// Run 49181345619 (2026-12-13) included a parent-origin resolver and
// repeated the same request ray in the JSD URL. All other bytes are fixed.
export const CLOUDFLARE_JSD_PARENT_TEMPLATE = CLOUDFLARE_JSD_TEMPLATE.replace(
  "var a=document.createElement('script');a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';",
  "var l=window.parent.location,o;try{o=new URL(l.origin).origin}catch(e){try{o=new URL(new URL(l.href).origin).origin}catch(e){o=''}}var u='/cdn-cgi/challenge-platform/scripts/jsd/main.js?ray=__RAY__',a=document.createElement('script');a.src=o?new URL(u,o).href:u;",
);
const templates = [CLOUDFLARE_JSD_TEMPLATE, CLOUDFLARE_JSD_PARENT_TEMPLATE];
const sha256 = value => createHash("sha256").update(value).digest("hex");

export function verifyCloudflareHTML(actualBytes, sourceBytes, pathname) {
  const actual = Buffer.from(actualBytes);
  const source = Buffer.from(sourceBytes);
  const evidence = {
    path: pathname, sourceBytes: source.length, sourceSHA256: sha256(source),
    deliveredBytes: actual.length, deliveredSHA256: sha256(actual), transformation: "none",
  };
  if (actual.equals(source)) return evidence;
  // The source fixes the only possible insertion boundaries. Do not scan
  // arbitrary inline scripts or round-trip application bytes through UTF-8.
  const closingTag = source.includes("</body>") ? "</body>" : "</html>";
  const offsets = [[source.lastIndexOf(closingTag), closingTag]];
  if (!/<body\b/i.test(source.toString("utf8")) && !source.includes("</body>")) {
    offsets.push([source.length, "document-end"]);
  }
  const extra = actual.length - source.length;
  for (const [offset, position] of offsets) {
    if (offset < 0 || extra <= 0 ||
        !actual.subarray(0, offset).equals(source.subarray(0, offset)) ||
        !actual.subarray(offset + extra).equals(source.subarray(offset))) continue;
    const inserted = actual.subarray(offset, offset + extra);
    const params = inserted.toString("utf8").match(/window\.__CF\$cv\$params=\{r:'([a-f0-9]{16})',t:'([A-Za-z0-9+/]{1,64}={0,2})'\}/);
    if (!params) continue;
    const [, ray, time] = params;
    const decodedTime = Buffer.from(time, "base64").toString("utf8");
    if (Buffer.from(decodedTime).toString("base64") !== time || !/^\d{10,13}(?:\.\d{1,6})?$/.test(decodedTime)) continue;
    if (templates.some(template => inserted.equals(Buffer.from(template.replaceAll("__RAY__", ray).replace("__TIME__", time))))) {
      return { ...evidence, transformation: "cloudflare-jsd-exact-template", injectedBytes: extra, injectionBefore: position };
    }
  }
  // A bounded public-HTML diagnostic makes unknown transforms reviewable.
  let start = 0;
  while (start < source.length && start < actual.length && source[start] === actual[start]) start++;
  let suffix = 0;
  while (suffix < source.length - start && suffix < actual.length - start &&
    source[source.length - suffix - 1] === actual[actual.length - suffix - 1]) suffix++;
  assert.fail(`Unexpected HTML transformation: ${JSON.stringify({ ...evidence,
    insertionOffset: start, sourceSuffixBytes: suffix, candidateOffset: offsets[0][0],
    addedHTML: actual.subarray(start, Math.min(actual.length - suffix, start + 1400)).toString("utf8"),
  })}`);
}
