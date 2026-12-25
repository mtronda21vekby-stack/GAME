import { expect, test } from "@playwright/test";
import { installApiAdapter } from "./apiAdapter";

test.beforeEach(async ({ page }) => {
  await installApiAdapter(page);
});

test("@off home keeps the sea clear and links to the complete games catalog", async ({ page }) => {
  await page.goto("/#spatial-start");
  const home = page.locator(".spatialPage");
  await expect(home).toHaveAttribute("data-scene-state", /ready|fallback/, { timeout: 18000 });
  await expect(home.locator(".spatialGameGrid, .spatialGamePanel, .spatialGalleryFoot")).toHaveCount(0);
  const next = home.locator(".enterWorlds");
  if (await home.getAttribute("data-scene-state") === "ready") {
    await expect(next).toHaveAttribute("href", "#spatial-worlds");
    await next.click();
    await expect(page.locator("#spatial-worlds")).toBeInViewport();
    await expect(page.locator(".spatialNavChapter")).toContainText("Океан");
  } else {
    await expect(next).toHaveAttribute("href", "#spatial-lab");
  }
  await page.locator("#spatial-start").evaluate(el => el.scrollIntoView({ behavior: "instant" }));
  const catalog = home.locator(".installationPlay");
  await expect(catalog).toHaveAttribute("href", "/games/");
  await catalog.click();
  await expect(page).toHaveURL(/\/games\/$/);
  await expect(page.locator(".bcGameRoster button")).toHaveCount(4);
});

test("@off home search opens a game without a floating source card and returns to the scene", async ({ page }) => {
  await page.goto("/#spatial-start");
  await page.locator(".spatialSceneNav button").click();
  await page.locator(".spatialIndex input").fill("evo");
  await page.locator(".spatialIndexResults button").click();
  const dialog = page.locator("#spatial-game-detail");
  await expect(page).toHaveURL(/#game\/evofish$/);
  await expect(dialog).toHaveAttribute("data-media-arrived", "true");
  await expect(dialog).toHaveAttribute("data-game-id", "evofish");
  await page.keyboard.press("Escape");
  await expect(page).toHaveURL(/#spatial-start$/);
  await expect(dialog).toBeHidden();
  await expect(page.locator(".spatialSceneNav button")).toBeVisible();
  await expect(page.locator(".spatialGamePanel")).toHaveCount(0);
});

test("@off closing an initial fragment releases the next card", async ({ page }) => {
  await page.goto("/spatial-preview#game/ballcrown");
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
  await page.goto("/#spatial-start");
  const label = page.locator(".spatialNavChapter");
  for (const [section, title] of [[".spatialAbout", "Продолжение"], ["#spatial-lab", "Лаборатория"]]) {
    await page.locator(section).evaluate(el => el.scrollIntoView({ behavior: "instant" }));
    await expect(label).toContainText(title);
  }
});

test("@off reducing motion during search keeps the visible count current", async ({ page }) => {
  await page.goto("/#spatial-start");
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
