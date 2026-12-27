import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { startMetrics } from "../../../../packages/core/src/metricsClient";

function fixture() {
  const document = Object.assign(new EventTarget(), { visibilityState: "visible" });
  const window = Object.assign(new EventTarget(), {
    location: { pathname: "/" },
    setInterval,
    clearInterval,
  });
  const navigator = { globalPrivacyControl: false, doNotTrack: "0" };
  const stored = new Map([["bc.clientId.v1", "private-account-id"], ["bc_anon_id", "old-visitor-id"]]);
  const localStorage = {
    getItem: vi.fn((key: string) => stored.get(key) ?? null),
    setItem: vi.fn((key: string, value: string) => { stored.set(key, value); }),
  };
  const fetch = vi.fn(async (_url: string, _init: RequestInit) => undefined);
  const body = (i: number) => JSON.parse(String(fetch.mock.calls[i][1].body));
  function visibility(state: string) {
    document.visibilityState = state;
    document.dispatchEvent(new Event("visibilitychange"));
  }
  for (const [key, value] of Object.entries({ window, navigator, document, localStorage, fetch })) {
    vi.stubGlobal(key, value);
  }
  return { fetch, window, navigator, localStorage, body, visibility };
}

describe("BLACKCROWN audience", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-20T23:40:00Z"));
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("visits each area with the day's token, without account identifiers, cookies, or paths", () => {
    const { fetch, body, localStorage } = fixture();
    for (const area of ["site", "lobby", "game"] as const) {
      const stop = startMetrics(area);
      stop();
    }
    expect(fetch).toHaveBeenCalledTimes(3);
    const token = body(0).clientId;
    expect(token).toMatch(/^v_[0-9a-f]{32}$/);
    expect(localStorage.getItem.mock.calls.flat()).toEqual(Array(3).fill("bc.visit.v1"));
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    for (const [i, area] of ["site", "lobby", "game"].entries()) {
      expect(fetch.mock.calls[i]).toEqual(["/api/metrics/ping", expect.objectContaining({
        method: "POST", credentials: "omit", mode: "same-origin", referrerPolicy: "origin", redirect: "error",
      })]);
      expect(body(i)).toEqual({ area, clientId: token, ttl: 90 });
    }
  });

  it("pauses in the background, handles bfcache restore once and disposes listeners", () => {
    const { fetch, visibility, window, localStorage } = fixture();
    visibility("hidden");
    const stop = startMetrics("lobby");
    vi.advanceTimersByTime(100_000);
    expect(localStorage.getItem).not.toHaveBeenCalled();
    visibility("visible");
    window.dispatchEvent(new Event("pageshow"));
    visibility("visible");
    expect(fetch).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(45_000);
    expect(fetch).toHaveBeenCalledTimes(2);
    window.dispatchEvent(new Event("pagehide"));
    vi.advanceTimersByTime(100_000);
    expect(fetch).toHaveBeenCalledTimes(2);
    window.dispatchEvent(new Event("pageshow"));
    expect(fetch).toHaveBeenCalledTimes(3);
    visibility("hidden");
    vi.advanceTimersByTime(100_000);
    expect(fetch).toHaveBeenCalledTimes(3);
    stop();
    visibility("visible");
    window.dispatchEvent(new Event("pageshow"));
    vi.advanceTimersByTime(100_000);
    expect(fetch).toHaveBeenCalledTimes(3);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("rechecks the admin route and browser privacy flags every time before touching storage", () => {
    const { fetch, window, navigator, localStorage } = fixture();
    window.location.pathname = "/admin";
    const stop = startMetrics("site");
    window.location.pathname = "/admin/sites";
    vi.advanceTimersByTime(45_000);
    window.location.pathname = "/games";
    navigator.globalPrivacyControl = true;
    vi.advanceTimersByTime(45_000);
    navigator.globalPrivacyControl = false;
    navigator.doNotTrack = "1";
    vi.advanceTimersByTime(45_000);
    expect(fetch).not.toHaveBeenCalled();
    expect(localStorage.getItem).not.toHaveBeenCalled();
    navigator.doNotTrack = "0";
    vi.advanceTimersByTime(45_000);
    window.location.pathname = "/admin/";
    vi.advanceTimersByTime(45_000);
    expect(fetch).toHaveBeenCalledTimes(1);
    stop();
  });

  it("rotates the token on an active tab across UTC midnight even if storage is blocked", () => {
    vi.setSystemTime(new Date("2026-12-20T23:59:00Z"));
    const { fetch, body, localStorage } = fixture();
    localStorage.getItem.mockImplementation(() => { throw new Error("blocked"); });
    localStorage.setItem.mockImplementation(() => { throw new Error("blocked"); });
    fetch.mockRejectedValueOnce(new TypeError("offline"));
    const stop = startMetrics("game");
    vi.advanceTimersByTime(90_000);
    expect(body(0).clientId).toBe(body(1).clientId);
    expect(body(2).clientId).not.toBe(body(1).clientId);
    stop();
  });

  it("skips the ping when a random token cannot be generated", () => {
    const { fetch } = fixture();
    vi.stubGlobal("crypto", undefined);
    const stop = startMetrics("site");
    expect(fetch).not.toHaveBeenCalled();
    stop();
  });
});
