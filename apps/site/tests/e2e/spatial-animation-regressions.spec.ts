import { expect, test } from "@playwright/test";
import { installApiAdapter } from "./apiAdapter";

test.beforeEach(async ({ page }) => {
  await installApiAdapter(page);
});

test("@off closing an initial fragment releases the next card", async ({ page }) => {
  await page.goto("/#game/ballcrown");
  const dialog = page.locator("#spatial-game-detail");
  await expect(dialog).toHaveAttribute("data-media-arrived", "true");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(page.locator("[data-case-handoff=true]")).toHaveCount(0);
  await page.locator('[data-game-id="evofish"] .spatialPanelPrimary').click();
  await expect(dialog).toHaveAttribute("data-media-arrived", "true");
  await expect(page).toHaveURL(/#game\/evofish$/);
});

test("@off switching a linked preview keeps keyboard focus and closes on home", async ({ page }) => {
  await page.goto("/about");
  await page.goto("/#game/ballcrown");
  const dialog = page.locator("#spatial-game-detail");
  await expect(dialog).toHaveAttribute("data-media-arrived", "true");
  await dialog.locator(".spatialMediaControl button").focus();
  await page.keyboard.press("ArrowRight");
  await expect(dialog).toHaveAttribute("data-game-id", "evofish");
  await expect(dialog).toHaveAttribute("data-media-arrived", "true");
  await expect.poll(() => dialog.evaluate(el => el.contains(document.activeElement))).toBe(true);
  await page.keyboard.press("ArrowLeft");
  await expect(dialog).toHaveAttribute("data-game-id", "ballcrown");
  await page.keyboard.press("Escape");
  await expect(page).toHaveURL("/");
  await expect(dialog).toBeHidden();
  await expect(page.locator(".spatialPage")).toBeVisible();
});

test("@off the current chapter follows the end and the reverse trip", async ({ page }) => {
  await page.goto("/");
  const label = page.locator(".spatialNavChapter");
  for (const [section, title] of [[".spatialAbout", "Продолжение"], ["#spatial-lab", "Лаборатория"]]) {
    await page.locator(section).evaluate(el => el.scrollIntoView({ behavior: "instant" }));
    await expect(label).toContainText(title);
  }
});

test("@off reducing motion during search keeps the visible count current", async ({ page }) => {
  await page.goto("/");
  await page.locator(".spatialSceneNav button").click();
  const query = page.locator(".spatialIndex input");
  const count = page.locator(".spatialIndexCount");
  await query.fill("evo");
  await expect(count).toHaveText("Найдено: 1");
  await page.emulateMedia({reducedMotion: "reduce"});
  await query.fill("zzzzzz");
  await expect(page.locator(".spatialSearchEmpty")).toBeVisible();
  await expect(count).toHaveText("Найдено: 0");
});
