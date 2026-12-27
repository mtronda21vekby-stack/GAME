export type MetricsApp = "site" | "lobby" | "game";

// A visit token must never be the credential used for guest account recovery.
// Keep one record per browser, replacing it on the first visit of a new UTC day.
const visitKey = "bc.visit.v1";
const interval = 45_000;

function visitId(day: string) {
  try {
    const stored = localStorage.getItem(visitKey);
    if (stored?.startsWith(day + ":")) {
      const id = stored.slice(day.length + 1);
      if (/^v_[0-9a-f]{32}$/.test(id)) return id;
    }
  } catch {
    // Private browsing may only allow an in-memory visit.
  }
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  const id = "v_" + Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
  try {
    localStorage.setItem(visitKey, day + ":" + id);
  } catch {
    // Reuse the in-memory token until this page closes or the UTC date changes.
  }
  return id;
}

function optedOut() {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean; msDoNotTrack?: string };
  const legacy = window as Window & { doNotTrack?: string };
  return nav.globalPrivacyControl === true ||
    [nav.doNotTrack, nav.msDoNotTrack, legacy.doNotTrack].some(flag => flag === "1" || flag === "yes");
}

export function startMetrics(area: MetricsApp) {
  let date = "";
  let clientId = "";
  let sentAt = 0;
  let timer: number | undefined;

  async function ping() {
    // The site uses client-side navigation. Recheck the route on each tick.
    if (document.visibilityState !== "visible" || /^\/admin(?:\/|$)/i.test(window.location.pathname) || optedOut()) return;
    try {
      const now = Date.now();
      const day = new Date(now).toISOString().slice(0, 10);
      if (date !== day) {
        clientId = visitId(day);
        date = day;
      } else if (now >= sentAt && now - sentAt < 3000) {
        // pageshow and visibilitychange can arrive together on Safari.
        return;
      }
      sentAt = now;
      await fetch("/api/metrics/ping", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ area, clientId, ttl: 90 }),
        credentials: "omit",
        cache: "no-store",
        mode: "same-origin",
        redirect: "error",
        referrerPolicy: "origin",
      });
    } catch {
      // Connectivity or unavailable browser crypto must not interrupt the app.
    }
  }

  function pause() {
    window.clearInterval(timer);
    timer = undefined;
  }
  function resume() {
    if (document.visibilityState !== "visible") return pause();
    if (timer !== undefined) return;
    void ping();
    timer = window.setInterval(ping, interval);
  }
  document.addEventListener("visibilitychange", resume);
  window.addEventListener("pagehide", pause);
  window.addEventListener("pageshow", resume);
  resume();

  return () => {
    pause();
    document.removeEventListener("visibilitychange", resume);
    window.removeEventListener("pagehide", pause);
    window.removeEventListener("pageshow", resume);
  };
}
