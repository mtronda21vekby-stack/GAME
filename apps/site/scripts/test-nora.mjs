// node --test scripts/test-nora.mjs
// CPU-only regression tests. Load the active player and rig, including the
// real camera, bone solver, weights and pad projection. Stub rasterization
// and image decoding. This does not test shader output or hardware FPS.
//
// Device QA on a fresh / entry, without flags
//   1. Record bc-breach.dataset.mode. Capture poster and 3d separately.
//   2. After data-phase=tracking, idle through the single and paired cues.
//      Short taps, an immediate swipe and UI presses must not set data-follow.
//   3. Hold bare glass for 5s, then wait 1s for the reach. Test each quadrant
//      (25/75% width × 35/65% height), then hold both indices. Move each one
//      separately and compare visible contact centers against the touch trace.
//   4. Release either finger. data-hands must drop from 2 to 1. Cancel the
//      remaining contact. After 600ms data-follow should no longer be present.
//   5. Retry while rotating, switching tabs and pausing. Check for stuck poses,
//      then exit to the skull and verify that normal scrolling still works.
import assert from "node:assert/strict";
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import test, { after } from "node:test";

const assets = new URL("../public/assets/arisa-v5/", import.meta.url);
const directory = mkdtempSync(join(tmpdir(), "nora-test-"));
after(() => rmSync(directory, {recursive:true, force:true}));
const source = (url) => readFileSync(url, "utf8");
const index = source(new URL("../src/noraAssets.ts", import.meta.url));
const intro = source(new URL(index.match(/intro-glass-[a-f0-9]+\.js/)[0], assets));
const scene = source(new URL(intro.match(/scene-glass-[a-f0-9]+\.js/)[0], assets));
function load(name, text) {
  const file = join(directory, name + ".mjs");
  writeFileSync(file, text.replaceAll("/assets/arisa-v5/", assets.href));
  return import(pathToFileURL(file).href);
}
const { GlassHolds, GlassIdle, GlassBudget, createLightContact } = await load("intro", intro +
  "\nexport { GlassHolds, GlassIdle, GlassBudget, createLightContact };");
const bounds = {left:20, top:30, width:400, height:800};
const pointer = (id,x,y) => ({pointerId:id, clientX:20+x*400, clientY:30+y*800, button:0});

test("independent 5s holds, smoothing, crossing, release and cancellation", () => {
  const h = new GlassHolds();
  h.down(pointer(4,.25,.35), bounds, 0);
  h.down(pointer(8,.75,.65), bounds, 500);
  assert.equal(h.update(4999), false);
  assert.equal(h.update(5001), true);
  assert.equal(h.handL.target, undefined);
  h.update(6000);
  assert.equal(h.handR.press,1);
  assert.equal(h.handL.press,0);
  h.update(6500);
  assert.equal(h.handL.press,1);
  h.move(pointer(4,.66,.28));
  h.move(pointer(8,.34,.74));
  h.update(6516);
  assert.ok(h.handR.target.x > .25 && h.handR.target.x < .66);
  h.update(7000);
  assert.ok(Math.abs(h.handR.target.x-.66) < .001);
  assert.ok(Math.abs(h.handL.target.x-.34) < .001);
  assert.equal(h.up(4,7000),true);
  h.update(7300);
  assert.equal(h.handL.press,1);
  assert.equal(h.handR.press,0);
  assert.ok(h.handR.reach > 0 && h.handR.reach < 1);
  h.cancel(7350);
  assert.equal(h.update(8000),false);
  assert.equal(h.points.size,0);
});

test("short tap and early swipe cannot turn into held poses", () => {
  const h = new GlassHolds();
  h.down(pointer(1,.2,.7),bounds,0);
  assert.equal(h.up(1,90),false);
  h.down(pointer(2,.8,.5),bounds,120);
  h.move(pointer(2,.8,.3));
  assert.equal(h.update(6800),false);
  assert.equal(h.points.size,0);
});

test("legacy idle 5s, 10s, activity and restart", () => {
  const idle = new GlassIdle(() => .5);
  idle.update(0);
  idle.update(4999);
  assert.equal(idle.cue,0);
  idle.update(5000);
  idle.update(6500);
  assert.equal(idle.handR.press,1);
  assert.equal(idle.handL.press,0);
  idle.update(10000);
  idle.update(11600);
  assert.equal(idle.handR.press+idle.handL.press,2);
  idle.touch(11650);
  idle.update(13000);
  assert.equal(idle.handR.press+idle.handL.press,0);
  assert.equal(idle.cue,0);
  idle.update(17400,true);
  assert.equal(idle.cue,0);
});

test("intentional frame pacing ignored, sustained overload and recovery", () => {
  const budget = new GlassBudget();
  let now = 0;
  const run = (count, dt, paced=false) => {
    while (count--) budget.sample(dt, now+=dt, paced);
  };
  run(190,33,true);
  run(1,620);
  assert.equal(budget.level,0);
  run(12,28);
  assert.equal(budget.level,1);
  run(12,28);
  assert.equal(budget.level,1);
  run(90,28);
  assert.equal(budget.level,2);
  run(350,16.7);
  assert.equal(budget.level,1);
  run(350,16.7);
  assert.equal(budget.level,0);
});

function stubGraphics(t) {
  const env = {
    Image: class { naturalWidth=390; decode(){} },
    createImageBitmap: async () => ({width:1,height:1}),
    document: {createElement: () => ({
      style:{},setAttribute(){},
      getContext: () => ({
        createLinearGradient: () => ({addColorStop(){}}),
        fillRect(){}, drawImage(){}, clearRect(){}, setTransform(){}
      })
    })},
    fetch: async url => new Response(readFileSync(new URL(url))),
    devicePixelRatio:3
  };
  for (const [name, value] of Object.entries(env)) {
    const previous = Object.getOwnPropertyDescriptor(globalThis,name);
    t.after(() => {
      if (previous) Object.defineProperty(globalThis,name,previous);
      else delete globalThis[name];
    });
    Object.defineProperty(globalThis,name,{configurable:true,writable:true,value});
  }
}

test("poster and skinned rig both reach two independent palm centers", async t => {
  stubGraphics(t);
  const poster = createLightContact({querySelector(){},insertBefore(){}}, "gloves");
  const { build } = await load("scene", scene
    .replace("r = dc(n),", "r = {render(scene){scene.updateMatrixWorld()},getPixelRatio(){return 0},setDrawingBufferSize(){}},")
    .replace("d = Tc(r, e, s, f),", "d = {parallax:{set(){}},resize(){},expose(){},contact(){},show(){}},"));
  const player = await build(null,{embedded:true});
  const hand = (x,y) => ({reach:1, press:1, slide:0, pulse:1, target:{x,y}});
  for (const [w,h] of [[390,844],[320,568],[1363,936],[844,390],[1920,1080]]) {
    player.resize(w,h,123);
    for (const [x,y] of [[.25,.35],[.25,.65],[.10,.20],[.10,.80]]) {
      const pose = {x:0,y:0,handR:hand(x,y),handL:hand(1-x,1-y)};
      player.frame(8.78,16,pose,11);
      const [right,left] = poster(pose,"portrait",w,h);
      for (const [pads, {target}] of [[pose.padsR,pose.handR],[pose.padsL,pose.handL],[right,pose.handR],[left,pose.handL]]) {
        const error = Math.hypot((target.x-pads[0].x)*w,(target.y-pads[0].y)*h);
        assert.ok(error < .01, w+"x"+h+" at "+target.x+","+target.y+" error "+error);
      }
    }
  }
});
