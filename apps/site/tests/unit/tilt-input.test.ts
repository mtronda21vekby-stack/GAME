import { describe, expect, it } from "vitest";
import { projectTilt } from "../../src/motion/tiltProjection";

const grip = { alpha: 0, beta: 55, gamma: 0 };

describe("phone as a window", () => {
  it("keeps the initial grip centred and suppresses tiny hand tremors", () => {
    for (const pose of [grip, { alpha: null, beta: 90, gamma: -7 }, { alpha: 338, beta: -110, gamma: 60 }]) {
      expect(projectTilt(pose, { ...pose, gamma: pose.gamma + .45 }, 0)).toEqual({x: 0, y: 0});
    }
  });
  it("projects left/right and up/down in the display frame, including landscape", () => {
    const pose = { ...grip, gamma: 9 };
    const portrait = projectTilt(grip, pose, 0);
    expect(portrait.x).toBeLessThan(-.5);
    expect(portrait.y).toBeCloseTo(0);
    expect(projectTilt(grip, { ...grip, beta: 64 }, 0).y).toBeLessThan(-.5);
    expect(projectTilt(grip, pose, 90).y).toBeCloseTo(-portrait.x);
    expect(projectTilt(grip, pose, 270).y).toBeCloseTo(portrait.x);
    expect(projectTilt(grip, pose, -90).y).toBeCloseTo(portrait.x);
  });
  it("uses a continuous normal through yaw wrap and the equivalent upright Euler poses", () => {
    const vertical = { alpha: 359, beta: 90, gamma: 0 };
    expect(projectTilt(vertical, { ...vertical, alpha: 2 }, 0).x).toBeCloseTo(
      projectTilt({ ...vertical, alpha: -1 }, { ...vertical, alpha: 2 }, 0).x
    );
    expect(projectTilt(grip, {alpha: 180, beta: 125, gamma: 180}, 0)).toEqual({x: 0, y: 0});
  });
  it("works without compass data and caps diagonal travel", () => {
    const { x, y } = projectTilt(grip, { alpha: null, beta: 80, gamma: 28 }, 0);
    expect(x).toBeLessThan(-.4);
    expect(y).toBeLessThan(-.4);
    expect(Math.hypot(x,y)).toBeLessThanOrEqual(1);
  });
});
