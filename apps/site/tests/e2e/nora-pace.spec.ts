import { expect, test } from "@playwright/test";
import { installApiAdapter } from "./apiAdapter";

test("@off one Nora model, both impacts, then the sculpture", async ({ page }) => {
  test.setTimeout(55000);
  await installApiAdapter(page);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const models: string[] = [];
  page.on("request", (request) => {
    const path = new URL(request.url()).pathname;
    if (/\/arisa-[^/]+\.bin$|\/blackcrown-skull-[^/]+\.glb$/.test(path)) models.push(path);
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const host = page.locator("bc-breach");
  await expect(host).toHaveAttribute("data-phase", "ready", { timeout: 18000 });
  const live = (await host.getAttribute("data-mode")) === "3d";
  await expect(host).toHaveAttribute("data-phase", "cracked", { timeout: 10000 });
  if (live) {
    expect(models.filter((path) => path.endsWith(".bin"))).toHaveLength(1);
    await expect(page.locator(".spatialSceneCanvas")).toHaveCount(0);
  }
  await expect(host).toHaveAttribute("data-phase", "breaking", { timeout: 10000 });
  await expect(host).toHaveAttribute("data-phase", "tracking", { timeout: 10000 });
  // V3 holds Nora after the second blow. The two idle cues are real poses,
  // with a fresh sequence after an input, until the visitor leaves.
  await expect(host).toHaveAttribute("data-hands", "1", { timeout: 14000 });
  await expect(host).toHaveAttribute("data-hands", "2", { timeout: 9500 });
  await page.mouse.move(114, 214);
  await expect(host).not.toHaveAttribute("data-gesture", "contact");
  await expect(host).not.toHaveAttribute("data-cue", /.+/);
  await host.getByRole("button", { name: "К черепу" }).click();
  await expect(host).toHaveCount(0, { timeout: 14000 });
  await expect(page.locator(".spatialPage")).toHaveAttribute("data-scene-state", /ready|fallback/, {
    timeout: 18000
  });
  if (live) expect(models.filter((path) => path.endsWith(".glb"))).toHaveLength(1);
});

test("@off skip during the first hit releases the renderer exactly once", async ({ page }) => {
  await installApiAdapter(page);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const host = page.locator("bc-breach");
  await expect(host).toHaveAttribute("data-phase", "cracked", { timeout: 18000 });
  await host.locator(".skip").click();
  await expect(host).toHaveCount(0);
  const home = page.locator(".spatialPage");
  await expect(home).toHaveAttribute("data-scene-state", /ready|fallback/, { timeout: 18000 });
  if ((await home.getAttribute("data-scene-state")) === "ready") {
    await expect(home.locator(".spatialSceneCanvas")).toHaveCount(1);
  }
  await expect(page.locator("#root")).toHaveJSProperty("inert", false);
});


test("@off Nora can still return automatically after the glass breaks", async ({ page }) => {
  await installApiAdapter(page);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const host = page.locator("bc-breach");
  await expect(host).toHaveAttribute("data-phase", "tracking", { timeout: 16000 });
  await host.getByRole("button", { name: "Автопереход" }).click();
  await expect(host).toHaveCount(0, { timeout: 11500 });
  await expect(page.locator("#root")).toHaveJSProperty("inert", false);
});
