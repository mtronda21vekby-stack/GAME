import { expect, test } from "@playwright/test";
import { installApiAdapter } from "./apiAdapter";

test.beforeEach(async ({ page }) => {
  await installApiAdapter(page);
  await page.emulateMedia({ reducedMotion: "reduce" });
});

test("@off the game list preserves deep links and filters, and previews lead to the right builds", async ({
  page
}) => {
  await page.goto("/games/#crown-front");
  const title = page.locator("#game-title");
  await expect(title).toHaveText("CROWN//FRONT");
  await expect(page.locator(".bcGameIntro a")).toHaveAttribute("href", "/games/crown-front/");
  await page.getByRole("combobox", { name: "Жанр игры" }).selectOption("Экшн");
  await expect(page.locator(".bcGameRoster button")).toHaveCount(2);
  await page.getByRole("searchbox").fill("evo");
  await page.getByRole("button", { name: "Показать все игры", exact: false }).click();
  await expect(page.locator(".bcGameRoster button")).toHaveCount(4);
  await page.locator(".bcGameRoster button").first().press("ArrowDown");
  await expect(title).toHaveText("EvoFish Next");
  await expect(page.locator(".bcGameIntro a")).toHaveAttribute("href", "/game/?mode=next");
  await expect(page).toHaveURL(/#evofish$/);
  await page.getByRole("button", { name: "Смотреть запись EvoFish Next" }).press("Enter");
  const clip = page.locator(".bcGameCover video");
  await expect(clip).toHaveAttribute("src", "/media/game-previews/evofish.webm");
  await expect(page.getByRole("button", { name: "Закрыть видео" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(clip).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Смотреть запись EvoFish Next" })).toBeFocused();
  await page.reload();
  await expect(title).toHaveText("EvoFish Next");
});

test("@off compact navigation, large covers, keyboard browsing and focus return", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/games/");
  await page.getByRole("button", { name: "Открыть меню" }).click();
  const menu = page.getByRole("dialog", { name: "Разделы сайта" });
  await expect(menu.getByRole("link", { name: "Игры", exact: true })).toHaveAttribute("aria-current", "page");
  await expect(menu).toHaveAttribute("data-view", "wide");
  await expect.poll(() => menu.evaluate(el => el.getBoundingClientRect().width)).toBe(198);
  await menu.getByRole("button", { name: "Свернуть названия" }).click();
  await expect.poll(() => menu.evaluate(el => el.getBoundingClientRect().width)).toBe(64);
  await expect(menu.getByRole("link", { name: "Сайты", exact: true })).toHaveAttribute("href", "/sites/");
  await menu.getByRole("link", { name: "Сайты", exact: true }).click();
  const expand = page.getByRole("button", { name: "Увеличить обложку" });
  await expand.click();
  const viewer = page.getByRole("dialog", { name: "Просмотр обложки" });
  await expect(viewer.getByRole("button", { name: "Телефон" })).toHaveAttribute("aria-pressed", "true");
  await viewer.getByRole("button", { name: "Компьютер" }).click();
  await expect(viewer.locator(".bcStudioScreen")).toHaveAttribute("data-phone", "false");
  await viewer.getByRole("button", { name: "Следующий проект" }).focus();
  const old = await viewer.locator("header a").getAttribute("href");
  await page.keyboard.press("ArrowRight");
  await expect(viewer.locator("header a")).not.toHaveAttribute("href", old!);
  await page.keyboard.press("Escape");
  await expect(viewer).toHaveCount(0);
  await expect(expand).toBeFocused();
  await page.getByRole("button", { name: "В начало страницы" }).click();
  await expect(page.locator(".platHeader>.platBrand")).toBeFocused();
});

test("@off About preserves comparison across scene changes and supports the small screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/about");
  const slider = page.getByRole("slider", { name: "Граница между Норой и короной" });
  await slider.press("ArrowRight");
  await expect(slider).toHaveValue("51");
  await page.getByRole("button", { name: "Корона", exact: true }).click();
  await expect(page.locator(".bcAboutMirror a")).toHaveAttribute("href", "/nexus-lab");
  await page.getByRole("button", { name: "Металл", exact: true }).click();
  await expect(page.locator(".bcAboutMirror a")).toHaveAttribute("href", "/#spatial-lab");
  await page.getByRole("button", { name: "Нора", exact: true }).click();
  await expect(slider).toHaveValue("51");
  await expect(page.locator("[data-replay=intro]")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
