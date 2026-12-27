// Nora is a standalone player, not a Vite bundle. Work on copies of the two
// JS modules and publish them with this script so older releases keep loading
// their own player. With no arguments, verify the live SHA-256 URL chain.
//
// node scripts/nora-assets.mjs [new-intro.js new-scene.js]
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const site = fileURLToPath(new URL("../", import.meta.url));
const root = resolve(site, "public/assets/arisa-v5");
const index = resolve(site, "src/noraAssets.ts");
const [intro, scene] = process.argv.slice(2);
if (!!intro !== !!scene) throw new Error("Provide copies of both player files, or neither to verify.");
const read = file => readFileSync(file, "utf8");
const source = read(index);
const previousIntro = source.match(/intro-glass-[a-f0-9]{12}\.js/)[0];
const template = read(intro || resolve(root, previousIntro));
const previousScene = template.match(/scene-glass-[a-f0-9]{12}\.js/)[0];

function stamp(kind, contents, expected) {
  const hash = createHash("sha256").update(contents).digest("hex").slice(0,12);
  const filename = kind + "-glass-" + hash + ".js";
  const destination = resolve(root, filename);
  if (!intro && filename !== expected) throw new Error("Invalid hash for " + expected);
  if (existsSync(destination)) {
    if (read(destination) !== contents) throw new Error("Refusing to overwrite " + filename);
  } else writeFileSync(destination, contents, {flag:"wx"});
  console.log(filename);
  return filename;
}

const nextScene = stamp("scene", read(scene || resolve(root, previousScene)), previousScene);
const nextIntro = stamp("intro", template.replaceAll(previousScene, nextScene), previousIntro);
if (intro && nextIntro !== previousIntro) writeFileSync(index, source.replace(previousIntro, nextIntro));
