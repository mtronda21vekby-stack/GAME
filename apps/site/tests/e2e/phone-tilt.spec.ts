import { expect, test, type Page } from "@playwright/test";
import { installApiAdapter } from "./apiAdapter";

test.use({ hasTouch: true, viewport: { width: 390, height: 844 }, contextOptions: { reducedMotion: "no-preference" } });

async function simulate(page: Page, permission: "denied" | "granted" | "implicit") {
  await installApiAdapter(page);
  await page.addInitScript(answer => {
    Object.defineProperty(window, "DeviceOrientationEvent", {
      configurable: true,
      value: answer === "implicit" ? {} : {
        requestPermission: async () => {
          const html = document.documentElement;
          html.dataset.requests = String(1 + Number(html.dataset.requests ?? 0));
          return answer;
        }
      }
    });
  }, permission);
}

const sample = (page: Page, gamma: number | null) => page.evaluate(angle => {
  window.dispatchEvent(Object.assign(new Event("deviceorientation"), { alpha: 0, beta: 56, gamma: angle }));
}, gamma);

test("@off tilt is opt-in and stays active from Nora to the ocean", async ({ page }) => {
  await simulate(page, "granted");
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const intro = page.locator("bc-breach .bcTilt");
  const home = page.locator(".spatialPage .bcTilt");
  await expect(intro).toBeVisible({ timeout: 18000 });
  await sample(page, 12);
  await expect(intro).toHaveAttribute("data-tilt", "off");
  expect(await page.locator("html").getAttribute("data-requests")).toBeNull();
  await intro.locator(".bcTiltSwitch").tap();
  await sample(page, null);
  await expect(intro).toHaveAttribute("data-tilt", "calibrating");
  await sample(page, 0);
  await sample(page, 15);
  await expect(intro).toHaveAttribute("data-tilt", "on");
  await page.locator("bc-breach .skip").click();
  await expect(home).toBeVisible({ timeout: 18000 });
  await expect(home.locator(".bcTiltSwitch")).toHaveAttribute("aria-pressed", "true");
  await home.locator(".bcTiltCenter").tap();
  await expect(home.getByRole("status")).toHaveText("Центр установлен");
  await page.locator("#spatial-worlds").evaluate(el => el.scrollIntoView({ behavior: "instant" }));
  await sample(page, -12);
  await expect(home).toHaveAttribute("data-tilt", "on");
  await page.evaluate(() => window.dispatchEvent(new Event("orientationchange")));
  await expect(home).toHaveAttribute("data-tilt", "calibrating");
  await expect(home.locator(".bcTiltCenter")).toBeHidden();
  await page.waitForTimeout(300);
  await sample(page, 5);
  await expect(home).toHaveAttribute("data-tilt", "on");
  await expect(page.locator("html")).toHaveAttribute("data-requests", "1");
  await home.locator(".bcTiltSwitch").tap();
  await sample(page, -18);
  await expect(home).toHaveAttribute("data-tilt", "off");
});

test("@off refusing motion leaves the unmodified touch controls available", async ({ page }) => {
  await simulate(page, "denied");
  await page.goto("/#spatial-start", {waitUntil: "domcontentloaded"});
  const home = page.locator(".spatialPage .bcTilt");
  await expect(home).toBeVisible({timeout:18000});
  await home.locator(".bcTiltSwitch").tap();
  await sample(page, 12);
  await expect(home).toHaveAttribute("data-tilt", "denied");
  await expect(home.locator(".bcTiltCenter")).toBeHidden();
  await page.locator(".crownMode").click();
  await expect(page.locator(".crownMode")).toHaveText("Вернуть точки");
});

test("@off tilt detects missing data and respects reduced motion without another prompt", async ({ page }) => {
  await simulate(page, "implicit");
  await page.goto("/#spatial-start", {waitUntil:"domcontentloaded"});
  const home = page.locator(".spatialPage .bcTilt");
  await expect(home).toBeVisible({timeout:18000});
  await home.locator(".bcTiltSwitch").tap();
  await sample(page, null);
  await expect(home).toHaveAttribute("data-tilt", "unavailable", {timeout: 6500});
  await home.locator(".bcTiltSwitch").tap();
  await sample(page, -14);
  await expect(home).toHaveAttribute("data-tilt", "on");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(home).toBeHidden();
  await sample(page, 11);
  await expect(home).toHaveAttribute("data-tilt", "off");
});
