import { expect, test } from "@playwright/test";
import { installApiAdapter } from "./apiAdapter";

test("@off the crown assembles and releases after Nora, including when the light changes", async ({
  page
}) => {
  await installApiAdapter(page);
  await page.goto("/");
  await expect(page.getByRole("dialog", { name: "BLACKCROWN. Нора разбивает стекло" })).toBeVisible();
  await page.locator("bc-breach .skip").click();
  await expect(page.locator("bc-breach")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Повторить сцену с Норой" })).toHaveText("Нора");
  const home = page.locator(".spatialPage");
  await expect(home).toHaveAttribute("data-scene-state", /ready|fallback/, {
    timeout: 18000
  });
  const action = page.locator(".crownMode");
  if ((await home.getAttribute("data-scene-state")) === "fallback") {
    await expect(action).toHaveCount(0);
    await expect(page.getByRole("link", { name: "К лаборатории" })).toHaveAttribute("href", "#spatial-lab");
    return;
  }
  await expect(action).toHaveText("Собрать корону");
  const { width, height } = page.viewportSize()!;
  await page.mouse.click(width * 0.5, height * 0.3);
  await expect(action).toHaveText("Вернуть точки");
  await page.getByRole("switch", { name: "Дневной режим" }).click();
  await expect(action).toHaveText("Вернуть точки");
  await action.press("Enter");
  await expect(action).toHaveText("Собрать корону");
  await action.press("Space");
  await action.click();
  await expect(action).toHaveText("Собрать корону");
  await page.locator(".spatialMotionToggle").click();
  await expect(action).toHaveCount(0);
  await page.locator(".spatialMotionToggle").click();
  await expect(action).toHaveText("Собрать корону");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(action).toBeHidden();
});
