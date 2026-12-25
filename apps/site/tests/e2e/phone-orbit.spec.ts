import { expect, test, type Page } from "@playwright/test";
import { installApiAdapter } from "./apiAdapter";

test.use({ hasTouch:true, viewport:{width:390,height:844}, contextOptions:{reducedMotion:"no-preference"} });

async function start(page: Page, permission: "granted" | "denied" | "pending" | "implicit") {
  await installApiAdapter(page);
  await page.addInitScript(answer => {
    Object.defineProperty(window, "DeviceMotionEvent", {
      configurable:true,
      value:answer === "implicit" ? {} : {
        requestPermission: () => {
          const d = document.documentElement.dataset;
          d.requests = String(Number(d.requests ?? 0) + 1);
          if (answer === "pending") return new Promise(resolve => {
            window.addEventListener("reply", () => resolve("granted"), { once:true });
          });
          return Promise.resolve(answer);
        }
      }
    });
    // Check the model-view matrix actually sent to WebGL. The moving dust
    // cannot satisfy this assertion just by producing different screenshots.
    if (!window.WebGL2RenderingContext) return;
    const gl = WebGL2RenderingContext.prototype;
    const model = new WeakSet<WebGLUniformLocation>();
    const uniform = gl.getUniformLocation;
    gl.getUniformLocation = function (program, name) {
      const loc = uniform.call(this,program,name);
      if (loc && name === "modelViewMatrix") model.add(loc);
      return loc;
    };
    const set = gl.uniformMatrix4fv;
    gl.uniformMatrix4fv = function (...args: Parameters<typeof set>) {
      const [loc,, data] = args;
      // The cast uses a model-space scale of ~153 here. Ignore haze sheets,
      // the room and views where the cast is still moving through profile.
      if (loc && model.has(loc) && this.canvas instanceof HTMLCanvasElement &&
          this.canvas.classList.contains("spatialSceneCanvas") && data instanceof Float32Array && Math.abs(data[0]) > 104) {
        const sign = data[0] > 0 ? "front" : "rear";
        if (document.documentElement.dataset.cast !== sign) document.documentElement.dataset.cast = sign;
      }
      return set.apply(this,args);
    };
  },permission);
  await page.goto("/#spatial-start", {waitUntil:"domcontentloaded"});
  const orbit = page.locator(".bcOrbitSwitch");
  await expect(orbit).toBeVisible({timeout:18000});
  return {orbit, center:page.locator(".bcTiltCenter"), panel:page.locator(".spatialPage .bcTilt")};
}

// A smooth rest-to-rest translation sampled at 60 Hz, with no change in tilt.
async function shift(page: Page, distance: number, startTime = 500) {
  await page.evaluate(([dx,start]) => {
    const a = (window.orientation ?? screen.orientation?.angle ?? 0)*Math.PI/180;
    for (let i=-32; i<68; i++) {
      const f = i<0 || i>=42 ? 0 : dx*2*Math.PI*Math.sin(2*Math.PI*(i+.5)/42)/(.7*.7);
      const e = Object.assign(new Event("devicemotion"), {
        acceleration:{x:Math.cos(a)*f, y:-Math.sin(a)*f, z:0}
      });
      Object.defineProperty(e,"timeStamp",{value:start+(i+32)*1000/60});
      window.dispatchEvent(e);
    }
  },[distance,startTime]);
}

test("@off translation reveals the rear geometry with no tilt and releases the rail at the ocean", async ({page}) => {
  const {orbit, center, panel} = await start(page,"granted");
  const root = page.locator("html");
  await expect(root).toHaveAttribute("data-cast","front");
  await shift(page,.21);
  expect(await root.getAttribute("data-requests")).toBeNull();
  await expect(orbit).toHaveAttribute("aria-pressed","false");
  await orbit.tap();
  await expect(panel).toHaveAttribute("data-orbit","calibrating");
  await shift(page,.21);
  await expect(panel).toHaveAttribute("data-orbit","on");
  await expect(root).toHaveAttribute("data-cast","rear");
  await expect(panel).toHaveAttribute("data-tilt","off");
  await page.touchscreen.tap(195,250);
  await expect(page.locator(".crownMode")).toHaveText("Вернуть точки");
  await center.tap();
  await expect(root).toHaveAttribute("data-cast","front");
  await shift(page,-.21,3000);
  await expect(root).toHaveAttribute("data-cast","rear");
  await page.locator("#spatial-worlds").evaluate(el => el.scrollIntoView({behavior:"instant"}));
  await expect(orbit).toBeHidden();
  await expect(panel).toHaveAttribute("data-orbit","off");
  await page.locator("#spatial-start").evaluate(el => el.scrollIntoView({behavior:"instant"}));
  await expect(orbit).toBeVisible();
  await expect(root).toHaveAttribute("data-cast","front");
  await expect(root).toHaveAttribute("data-requests","1");
});

test("@off motion refusal still permits a drag without an accidental crown strike", async ({page}) => {
  const {orbit, panel, center} = await start(page,"denied");
  await orbit.tap();
  await expect(panel).toHaveAttribute("data-orbit","manual");
  await expect(panel.getByRole("status")).toContainText("Проведите");
  await page.mouse.move(307,250);
  await page.mouse.down();
  await page.mouse.move(71,250,{steps:12});
  await page.mouse.up();
  await expect(page.locator("html")).toHaveAttribute("data-cast","rear");
  await expect(page.locator(".crownMode")).toHaveText("Собрать корону");
  await center.tap();
  await expect(page.locator("html")).toHaveAttribute("data-cast","front");
  await orbit.press("ArrowRight");
  await orbit.press("Escape");
  await expect(panel).toHaveAttribute("data-orbit","off");
});

test("@off a late permission cannot start tracking after cancellation",async ({page})=>{
  const {orbit,panel} = await start(page,"pending");
  await orbit.tap();
  await expect(panel).toHaveAttribute("data-orbit","asking");
  await orbit.tap();
  await page.evaluate(()=>window.dispatchEvent(new Event("reply")));
  await shift(page,.22);
  await expect(panel).toHaveAttribute("data-orbit","off");
  await expect(page.locator("html")).toHaveAttribute("data-cast","front");
});

test("@off orientation changes recalibrate, pause and reduced motion release the sensor",async ({page})=>{
  const {orbit,panel} = await start(page,"implicit");
  await orbit.tap();
  await shift(page,-.22);
  await expect(panel).toHaveAttribute("data-orbit","on");
  await page.evaluate(()=>window.dispatchEvent(new Event("orientationchange")));
  await expect(panel).toHaveAttribute("data-orbit","calibrating");
  await page.waitForTimeout(320);
  await shift(page,0,3200);
  await expect(panel).toHaveAttribute("data-orbit","on");
  await page.locator(".spatialMotionToggle").click();
  await expect(panel).toHaveAttribute("data-orbit","off");
  await page.locator(".spatialMotionToggle").click();
  await orbit.tap();
  await page.emulateMedia({reducedMotion:"reduce"});
  await expect(orbit).toBeHidden();
  await expect(panel).toHaveAttribute("data-orbit","off");
});
