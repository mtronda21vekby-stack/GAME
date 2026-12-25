import { expect, test, type Locator, type Page } from "@playwright/test";
import { installApiAdapter } from "./apiAdapter";

async function checkSetting(page: Page, control: Locator, day: boolean) {
  await expect(control).toHaveAttribute("aria-checked", String(day));
  await expect(page.locator("html")).toHaveAttribute("data-bc-theme", day ? "day" : "night");
  await expect(control).toHaveCSS("--dial-travel", day ? "1.0000" : "0.0000");
  await expect(page.locator('meta[name="color-scheme"]')).toHaveAttribute("content", day ? "light" : "dark");
}

test("@off one setting crosses the intro, installation, games entry and refresh", async ({ page }) => {
  await installApiAdapter(page);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const intro = page.locator("bc-breach");
  const control = intro.getByRole("switch", { name: "Дневной режим" });
  await checkSetting(page, control, false);
  await expect(control.locator(".bcTrack")).toBeVisible();
  await control.focus();
  await page.keyboard.press("ArrowRight");
  await checkSetting(page, control, true);
  await expect(intro).toHaveAttribute("data-paused", "");
  await intro.locator(".skip").click();
  await expect(intro).toHaveCount(0);
  const nav = page.locator(".platHeader .bcDial");
  await checkSetting(page, nav, true);
  await page.goto("/games/");
  await checkSetting(page, nav, true);
  await nav.press("Space");
  await checkSetting(page, nav, false);
  await page.reload();
  await checkSetting(page, nav, false);
});

test("@off dragging the pixel handle previews and commits once, rapid clicks reverse it", async ({ page }) => {
  await installApiAdapter(page);
  await page.goto("/about");
  const control = page.locator(".platHeader .bcDial");
  await checkSetting(page, control, false);
  const bounds = await control.boundingBox();
  if (!bounds) throw new Error("Missing day/night control");
  expect(bounds.height).toBeGreaterThanOrEqual(44);
  const { x, y, width, height } = bounds;
  await page.mouse.move(x + width * 0.25, y + height / 2);
  await page.mouse.down();
  await page.mouse.move(x + width * 0.57, y + height / 2, { steps: 4 });
  await expect(page.locator("html")).toHaveAttribute("data-bc-theme", "day");
  expect(await page.evaluate(() => localStorage.getItem("bc.appearance.v1"))).toBeNull();
  await page.mouse.up();
  await checkSetting(page, control, true);
  await control.click({ clickCount: 3, delay: 24 });
  await checkSetting(page, control, false);
  await page.reload();
  await checkSetting(page, control, false);
});

test("@off day mode and keyboard access still work when preference storage is blocked", async ({ page }) => {
  await installApiAdapter(page);
  await page.addInitScript(() => {
    const set = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (key === "bc.appearance.v1") throw new DOMException("Blocked", "SecurityError");
      set.call(this, key, value);
    };
  });
  await page.goto("/about");
  const control = page.getByRole("switch", { name: "Дневной режим" });
  await control.press("Enter");
  await checkSetting(page, control, true);
  await control.press("ArrowLeft");
  await checkSetting(page, control, false);
});
