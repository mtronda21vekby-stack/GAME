import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { CLOUDFLARE_JSD_TEMPLATE, CLOUDFLARE_JSD_PARENT_TEMPLATE, verifyCloudflareHTML } from "../lib/verify-cloudflare-html.mjs";

const source = Buffer.from('<!doctype html><html><head></head><body><h1>Игра</h1><script>window.app=true;</script></body></html>');
const time = Buffer.from("1791850000.000000").toString("base64");
const script = CLOUDFLARE_JSD_TEMPLATE.replace("__RAY__", "a49a95dbe854e56c").replace("__TIME__", time);
const inject = extra => Buffer.from(source.toString().replace("</body>", `${extra}</body>`));

test("Exact source HTML keeps an unmodified raw delivery hash", () => {
  const evidence = verifyCloudflareHTML(source, source, "/game/");
  assert.equal(evidence.transformation, "none");
  assert.equal(evidence.sourceSHA256, evidence.deliveredSHA256);
});
test("Only the exact Cloudflare JSD template is accounted for and both hashes remain visible", () => {
  const evidence = verifyCloudflareHTML(inject(script), source, "/game/");
  assert.equal(evidence.transformation, "cloudflare-jsd-exact-template");
  assert.equal(evidence.injectedBytes, Buffer.byteLength(script));
  assert.notEqual(evidence.sourceSHA256, evidence.deliveredSHA256);
  assert.equal(evidence.sourceBytes, source.length);
});
test("Observed production bootstrap has exactly the captured 938 bytes", () => {
  const observed = CLOUDFLARE_JSD_TEMPLATE.replace("__RAY__", "a49aaa497e1d4531")
    .replace("__TIME__", "MTc5MTg1NTkyOQ==");
  assert.equal(Buffer.byteLength(observed), 938);
  assert.equal(verifyCloudflareHTML(inject(observed), source, "/game/").injectedBytes, 938);
});
test("The Unity export with an implicit closing body preserves every original byte", () => {
  const implicit = Buffer.from(source.toString().replace("</body>", ""));
  const delivered = Buffer.from(implicit.toString().replace("</html>", `${script}</html>`));
  const evidence = verifyCloudflareHTML(delivered, implicit, "/game/index.html");
  assert.equal(evidence.injectionBefore, "</html>");
  assert.equal(evidence.sourceBytes, implicit.length);
  assert.equal(evidence.transformation, "cloudflare-jsd-exact-template");
});
test("A document with both body tags omitted can receive only an exact terminal CDN bootstrap", () => {
  const implicit = Buffer.from(source.toString().replace("<body>", "").replace("</body>", "") + "\n");
  const evidence = verifyCloudflareHTML(Buffer.concat([implicit, Buffer.from(script)]), implicit, "/game/");
  assert.equal(evidence.injectionBefore, "document-end");
  assert.throws(() => verifyCloudflareHTML(Buffer.concat([implicit, Buffer.from(script + "<script>alert(1)</script>")]), implicit, "/game/"));
});
for (const [name, html] of [
  ["duplicate JSD injection", inject(script + script)],
  ["JSD in unexpected document position", Buffer.from(source.toString().replace("</head>", `${script}</head>`))],
  ["unknown script", inject('<script src="https://untrusted.test/x.js"></script>')],
  ["extra script alongside valid JSD", inject(script + "<script>alert(1)</script>")],
  ["changed JSD source", inject(script.replace("'/cdn-cgi/challenge-platform/scripts/jsd/main.js'", "'https://untrusted.test/x.js'"))],
  ["additional JSD code", inject(script.replace("function c(){", "function c(){alert(1);"))],
  ["malformed request ray", inject(script.replace("a49a95dbe854e56c", "not-a-ray"))],
  ["non-timestamp JSD parameter", inject(script.replace(time, Buffer.from("arbitrary data").toString("base64")))],
  ["changed original app HTML", Buffer.from(inject(script).toString().replace("Игра", "Подмена"))],
  ["changed original app script", Buffer.from(inject(script).toString().replace("app=true", "app=false"))],
  ["truncated JSD wrapper", inject(script.slice(0, -12))],
]) test(`Reject ${name}`, () => assert.throws(() => verifyCloudflareHTML(html, source, "/game/"), /Unexpected HTML transformation/));

const ray = "a698e46778c5dddf";
const encoded = "MTc5NzIwNjA0Nw==";
const parentScript = CLOUDFLARE_JSD_PARENT_TEMPLATE.replaceAll("__RAY__", ray).replace("__TIME__", encoded);
test("Run 49181345619 matches the exact delivered launcher and preserves the original SHA-256", () => {
  const launcher = readFileSync(new URL("../../apps/site/public/games/ballcrown/index.html", import.meta.url));
  const delivered = launcher.toString().replace("</body>", () => parentScript + "</body>");
  const evidence = verifyCloudflareHTML(delivered, launcher, "/games/ballcrown/");
  assert.equal(evidence.sourceSHA256, "1974f50b7a307e63cc8c3ceee7f17f8f3b5dfb5f2467cf5a6427437d6b3d4270");
  assert.equal(evidence.deliveredSHA256, "8761dc96d1e8c40895332194b4176b1134a90df7cbfbd4889a239133d875b118");
  assert.equal(evidence.injectedBytes, 1114);
  assert.equal(evidence.injectionBefore, "</body>");
});

for (const [version, jsd] of [["original", script], ["parent", parentScript]]) {
  test(`The ${version} bootstrap ignores preceding inline IIFEs and handles implicit bodies`, () => {
    const page = "<html><script>(function(){window.app=true})()</script></html>\n";
    assert.equal(verifyCloudflareHTML(page.replace("</html>", () => jsd + "</html>"), page, "/game/").injectionBefore, "</html>");
    assert.equal(verifyCloudflareHTML(page + jsd, page, "/game/").injectionBefore, "document-end");
  });
}
for (const [name, html] of [
  ["mismatched request ray", inject(parentScript.replace("?ray=" + ray, "?ray=a698e46778c5ddde"))],
  ["unsubstituted request ray", inject(parentScript.replace("?ray=" + ray, "?ray=__RAY__"))],
  ["noncanonical base64 timestamp", inject(parentScript.replace(encoded, encoded.slice(0, -2)))],
  ["incorrect parent resolver", inject(parentScript.replace("window.parent.location", "window.location"))],
  ["modified URL", inject(parentScript.replace("/cdn-cgi/", "//untrusted.test/"))],
  ["mixed bootstrap versions", inject(script + parentScript)],
  ["nested placement", Buffer.from(source.toString().replace("window.app", () => parentScript + "window.app"))],
  ["trailing bootstrap with explicit body", Buffer.concat([source, Buffer.from(parentScript)])],
  ["parent bootstrap with modified application code", Buffer.from(inject(parentScript).toString().replace("app=true", "app=null"))],
]) test(`Reject ${name}`, () => assert.throws(() => verifyCloudflareHTML(html, source, "/game/"), /Unexpected HTML transformation/));
