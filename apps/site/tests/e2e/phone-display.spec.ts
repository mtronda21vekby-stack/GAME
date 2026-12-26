import { expect, test } from "@playwright/test";
import { installApiAdapter } from "./apiAdapter";

test.use({
  hasTouch: true, isMobile: true, viewport: { width: 393, height: 667 },
  contextOptions: { screen: { width: 393, height: 852 }, reducedMotion: "no-preference" }
});

test("@off the scene covers the display through resizing, rotation and reduced motion", async ({ page }) => {
  await installApiAdapter(page);
  await page.goto("/#spatial-start", { waitUntil: "domcontentloaded" });
  const canvas = page.locator(".spatialSceneCanvas");
  await expect(page.locator(".spatialPage")).toHaveAttribute("data-scene-state", "ready", { timeout: 18000 });
  const sea = page.locator("#spatial-worlds");
  for (const [width, height] of [[393,667], [393,724], [852,334], [393,852], [320,568]]) {
    const previous = page.viewportSize()!;
    const rotated = (width > height) !== (previous.width > previous.height);
    await page.setViewportSize({ width, height });
    if (rotated) {
      await expect.poll(() => sea.evaluate(el => Math.abs(el.getBoundingClientRect().top))).toBeLessThan(4);
    } else {
      // Let the browser deliver ResizeObserver before positioning the sea
      // and the scroll event before simulating the next physical turn.
      await sea.evaluate(el => new Promise<void>(resolve => requestAnimationFrame(() => {
        el.scrollIntoView({ behavior: "instant" });
        requestAnimationFrame(() => resolve());
      })));
    }
    await expect.poll(() => canvas.evaluate(el => {
      const box = el.getBoundingClientRect();
      return box.left <= 1 && box.right >= innerWidth - 1 && box.top <= 1 &&
        box.bottom >= innerHeight - 1 && document.documentElement.scrollWidth <= innerWidth;
    })).toBe(true);
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".spatialJourney")).not.toHaveAttribute("data-edge-flow", "");
  await page.locator("#spatial-start").evaluate(el => el.scrollIntoView({ behavior: "instant" }));
  await expect(canvas).toBeInViewport();
});

test("@off phone navigation keeps the keyboard closed and allows native fullscreen when available", async ({ page }) => {
  await installApiAdapter(page);
  await page.goto("/#spatial-start", { waitUntil: "domcontentloaded" });
  const menu = page.getByRole("button", { name: "Открыть навигатор и поиск игр" });
  await menu.tap();
  const panel = page.locator("#bc-corner-menu");
  await expect(panel).toBeVisible();
  await expect(panel.getByRole("button", {name: "Закрыть навигатор"})).toBeFocused();
  await expect(panel.getByRole("searchbox")).toHaveCount(0);
  if (await page.evaluate(() => document.fullscreenEnabled)) {
    await page.getByRole("button", { name: "На весь экран", exact: true }).tap();
    await expect.poll(() => page.evaluate(() => document.fullscreenElement === document.documentElement)).toBe(true);
    await menu.tap();
    await page.getByRole("button", { name: "Выйти из полноэкранного режима" }).tap();
    await expect.poll(() => page.evaluate(() => document.fullscreenElement === null)).toBe(true);
  } else {
    await expect(page.getByRole("button", { name: "На весь экран", exact: true })).toHaveCount(0);
    await page.getByRole("button", { name: "Закрыть навигатор" }).tap();
  }
  await expect(menu).toBeVisible();
});
