import { describe, expect, it } from "vitest";
import { Euler, Vector3 } from "three";
import { accelerationSign, HandTravel, toGrip, xyz, type XYZ } from "../../src/motion/handTravel";
import { turnTravel } from "../../src/motion/orbitPose";

function handset(hz = 60) {
  let now = 0;
  const travel = new HandTravel();
  const sample = (a: XYZ, spin = 0, dt = 1000/hz) => travel.sample(now += dt, a, spin);
  const hold = (seconds = .42) => {
    for (let i = 0; i < hz * seconds; ++i) sample(xyz());
  };
  const shift = (dx: number, dy = 0, dz = 0, seconds = .7) => {
    const frames = Math.round(hz * seconds);
    for (let i = 0; i < frames; ++i) {
      const f = 2*Math.PI * Math.sin(2*Math.PI*(i+.5)/frames) * (hz/frames)**2;
      sample({x: f*dx, y: f*dy, z: f*dz});
    }
    hold();
  };
  return {travel, sample, hold, shift};
}

describe("short phone travel", () => {
  it.each([30, 60, 90, 120])("measures displacement and holds it after braking at %i Hz", hz => {
    const {travel, hold, shift} = handset(hz);
    hold();
    expect(travel.ready).toBe(true);
    shift(.112, -.071, .049);
    expect(travel.position.x).toBeCloseTo(.112, 2);
    expect(travel.position.y).toBeCloseTo(-.071, 2);
    expect(travel.position.z).toBeCloseTo(.049, 2);
    const fixed = {...travel.position};
    hold(20);
    expect(travel.position).toEqual(fixed);
    shift(-.112, .071, -.049);
    expect(travel.position).toEqual(xyz());
    shift(-.204, 0, 0, 1.35);
    expect(turnTravel(travel.position.x)).toBeLessThan(-.92);
    travel.zero();
    expect(travel.position).toEqual(xyz());
    expect(travel.ready).toBe(true);
  });
  it("distinguishes a constant-speed interval from the end of a stroke", () => {
    const {travel, sample, hold} = handset(100);
    hold();
    for (let i=0; i<20; ++i) sample({x:1,y:0,z:0});
    hold(.8);
    for (let i=0; i<20; ++i) sample({x:-1,y:0,z:0});
    hold();
    expect(travel.position.x).toBeCloseTo(.2, 2);
  });
  it("rejects large rotation, intervals without samples, malformed data and the braking tail", () => {
    const {travel, sample, hold, shift} = handset();
    hold();
    shift(.1);
    const fixed = {...travel.position};
    for (const gap of [false, true]) {
      for(let i=0; i<12; ++i) sample({x:2,y:0,z:0});
      expect(travel.position.x).toBeGreaterThan(fixed.x);
      sample(xyz(), gap ? 0 : 200, gap ? 650 : 17);
      for(let i=0; i<12; ++i) sample({x:-2,y:0,z:0});
      hold();
      expect(travel.position).toEqual(fixed);
    }
    expect(travel.sample(Infinity,xyz(),0)).toBe(false);
    expect(sample({x:NaN,y:0,z:0})).toBe(false);
    expect(sample({x:40,y:0,z:0})).toBe(false);
    expect(travel.position).toEqual(fixed);
    travel.reset();
    expect(travel.ready).toBe(false);
    expect(travel.position).toEqual(xyz());
  });
  it("never starts an inspection from stationary sensor bias, tremor or reorientation", () => {
    const {travel,sample} = handset();
    for (let i=0; i<2400; ++i) {
      const x=.09 + .1*Math.sin(i*.86);
      const y=.06 + .1*Math.cos(i*.67);
      expect(sample({x,y,z:-.12}, i>24?28:0)).toBe(false);
    }
    expect(travel.ready).toBe(true);
    expect(travel.position).toEqual(xyz());
  });
  it("suppresses tiny offsets and maps both sides continuously to a half orbit", () => {
    expect(turnTravel(.004)).toBe(0);
    expect(turnTravel(.11)).toBeCloseTo(.5, 1);
    expect(turnTravel(.25)).toBeCloseTo(1);
    expect(turnTravel(-.25)).toBeCloseTo(-1);
    for (let i=1;i<300;i++)expect(turnTravel(i/1000)).toBeGreaterThanOrEqual(turnTravel((i-1)/1000));
  });
  it("compensates grip changes, axis rotation, north wrap and opposite accelerometer conventions", () => {
    const initial = {alpha:359,beta:63,gamma:-4}, pose = {alpha:9,beta:83,gamma:17};
    const rad = Math.PI/180;
    const grip = (p:typeof pose) => new Euler(p.beta*rad,p.gamma*rad,p.alpha*rad,"ZXY");
    const inverse = new Vector3(1,0,0).applyEuler(grip(initial));
    const inPhone = (v:Vector3) => v.applyAxisAngle(new Vector3(0,0,1),-pose.alpha*rad)
      .applyAxisAngle(new Vector3(1,0,0),-pose.beta*rad).applyAxisAngle(new Vector3(0,1,0),-pose.gamma*rad);
    for (const sign of [-1,1]) {
      const a = inPhone(inverse.clone()).multiplyScalar(sign);
      const total = inPhone(new Vector3(0,0,9.81)).multiplyScalar(sign);
      expect(accelerationSign(total,pose,0)).toBe(sign);
      const result = toGrip(xyz(),a,initial,pose,0,sign);
      expect(result.x).toBeCloseTo(1, 8);
      expect(Math.hypot(result.y,result.z)).toBeLessThan(1e-10);
      expect(toGrip(xyz(),a,initial,pose,90,sign).y).toBeCloseTo(1, 8);
      expect(toGrip(xyz(),a,initial,pose,-90,sign).y).toBeCloseTo(-1, 8);
    }
  });
});
