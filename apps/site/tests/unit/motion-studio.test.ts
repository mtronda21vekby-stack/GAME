import { describe, expect, it } from "vitest";
import { validatePhotos } from "../../src/motion/useMotionStudio";

describe("Motion Studio photos", () => {
  const photo = (type = "image/jpeg", size = 100) => ({ type, size }) as File;
  const photos = (count: number) => Array.from({ length: count }, () => photo());
  it("accepts 5–10 stills up to 25 MiB each", () => {
    expect(
      validatePhotos([
        ...photos(3),
        photo("image/png", 25 * 1024 * 1024),
        photo("image/webp")
      ])
    ).toBe("");
    expect(validatePhotos(photos(10))).toBe("");
  });
  it("keeps an empty file picker distinct from demo mode", () => {
    for (const count of [0, 1, 4, 11])
      expect(validatePhotos(photos(count))).toMatch(/от 5 до 10/);
  });
  it("rejects the entire batch if any one file is too large or unsupported", () => {
    expect(
      validatePhotos([photo("image/png", 25 * 1024 * 1024 + 1), ...photos(4)])
    ).toMatch(/25 МБ/);
    expect(validatePhotos([...photos(9), photo("image/svg+xml")])).toMatch(/JPG/);
  });
});
