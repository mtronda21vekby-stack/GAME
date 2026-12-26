import { expect, test } from "@playwright/test";
import { installApiAdapter } from "./apiAdapter";

test.beforeEach(async ({ page }) => {
  await installApiAdapter(page);
});

test("@off the ocean opens the comparison without preloading the renderer or neural model", async ({
  page
}) => {
  const activity: string[] = [];
  page.on("request", (request) => {
    const path = new URL(request.url()).pathname;
    if (path.startsWith("/motion/")) activity.push(path);
  });
  await page.goto("/#spatial-worlds");
  const slider = page.getByRole("slider", { name: "Сравнить GENESIS и UNDERGROUND" });
  await expect(slider).toBeInViewport();
  await expect(slider).toHaveValue("47");
  await slider.press("End");
  await expect(slider).toHaveValue("100");
  await slider.press("Home");
  await expect(slider).toHaveValue("0");
  await expect
    .poll(() =>
      page
        .locator(".bcMixPhoto")
        .evaluateAll(
          (images) =>
            images.filter((i) => (i as HTMLImageElement).naturalWidth > 0).length
        )
    )
    .toBe(2);
  expect(activity.filter((p) => /models\/|worker|\.mjs$|\.m4a$|\/rr\//.test(p))).toEqual(
    []
  );
  await page.goto("/spatial-preview#spatial-worlds");
  await expect(page.locator(".spatialGallerySection")).toBeAttached();
  await expect(page.locator(".bcMotionStage")).toHaveCount(0);
});

test("@off custom photos stay on the device and invalid batches cannot be rendered", async ({
  page
}) => {
  await page.goto("/#spatial-worlds");
  await page.getByRole("button", { name: "Свои фото" }).click();
  const studio = page.locator("dialog.bcMaker");
  const chooser = studio.locator("input[type=file]");
  const file = await (await page.request.get("/motion/preview/c6.jpg")).body();
  const selection = Array.from({ length: 5 }, (_, i) => ({
    name: i + ".jpg",
    mimeType: "image/jpeg",
    buffer: file
  }));
  const build = studio.getByRole("button", { name: "Создать ролик" });
  await chooser.setInputFiles(selection.slice(0, 4));
  await expect(studio.getByRole("alert")).toContainText("от 5 до 10");
  await expect(build).toBeDisabled();
  await chooser.setInputFiles(selection);
  await expect(studio.locator("img")).toHaveCount(5);
  await expect(build).toBeEnabled();
  const requests: string[] = [];
  page.on("request", (r) => {
    if (r.method() !== "GET") requests.push(r.method() + " " + new URL(r.url()).pathname);
  });
  await studio.getByLabel("Название в титрах").fill("Road 01");
  await page.keyboard.press("/");
  await expect(page.locator("dialog#bc-corner-menu, dialog.spatialIndex")).not.toBeVisible();
  await build.click();
  await expect(studio.getByRole("status")).toBeVisible();
  await studio.getByRole("button", { name: "Остановить", exact: true }).click();
  await expect(studio).toHaveCount(0);
  await expect(page.locator(".spatialPage")).not.toHaveAttribute(
    "data-tilt-paused",
    "true"
  );
  await expect(page.locator(".bcMotionStage")).toBeInViewport();
  expect(requests).toEqual([]);
});

test("@off cancelling a demo restores the user's pause state and the original scroll position", async ({
  page
}) => {
  await page.goto("/#spatial-worlds");
  const pause = page.locator(".spatialMotionToggle");
  await pause.click();
  const button = page.getByRole("button", { name: "Создать демо" });
  await button.scrollIntoViewIfNeeded();
  const y = await page.evaluate(() => scrollY);
  await button.click();
  await expect(page.locator(".bcMaker progress")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator(".bcMaker")).toHaveCount(0);
  await expect(pause).toHaveAttribute("aria-pressed", "true");
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(y);
  await expect
    .poll(() => page.evaluate(() => document.body.style.overflow))
    .not.toBe("hidden");
  await expect(button).toBeEnabled();
});

test("@off the studio stays reachable when WebGL is unavailable", async ({ page }) => {
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      type: string,
      ...args: unknown[]
    ) {
      return type.includes("webgl") ? null : Reflect.apply(get, this, [type, ...args]);
    } as typeof get;
  });
  await page.goto("/#spatial-worlds");
  await expect(page.locator(".spatialPage")).toHaveAttribute(
    "data-scene-state",
    "fallback",
    { timeout: 18000 }
  );
  await expect(page.getByRole("button", { name: "Свои фото" })).toBeInViewport();
  await page.getByRole("button", { name: "Свои фото" }).click();
  await expect(page.locator(".bcMaker")).toBeVisible();
  await page.locator(".bcMaker .bcExit").click();
  await expect(page.locator(".bcMaker")).toHaveCount(0);
});
