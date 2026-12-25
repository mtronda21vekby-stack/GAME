import { attachTilt, disableTilt, toggleTilt } from "./deviceTilt";

const phone = `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <g transform="rotate(24 12 12)"><rect x="7.1" y="3" width="9.8" height="18" rx="2.3"/><path d="M11 18.3h2"/></g>
  <path d="M2 12a10 10 0 0 1 4.1-8M2 12l-1-2.5M2 12l2-1.6M22 12a10 10 0 0 1-4.1 8M22 12l1 2.5M22 12l-2 1.6"/>
</svg>`;
const crosshair = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">
  <circle cx="12" cy="12" r="7.5"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4"/><circle cx="12" cy="12" r="1" fill="currentColor"/>
</svg>`;

const messages = {
  off: "",
  asking: "Разрешите доступ к датчикам движения",
  calibrating: "Определяем центр…",
  on: "Слегка наклоните телефон",
  denied: "Доступ к движению закрыт. Проверьте настройки браузера.",
  unavailable: "Нет данных о наклоне. Откройте сайт в браузере телефона."
};

type OrbitFactory = (display: (active: boolean, message: string) => void) => {
  center: () => void; refresh: () => void; remove: () => void;
};

export function mountTiltControl(node: HTMLElement, host: HTMLElement, intro = false, mountOrbit?: OrbitFactory) {
  node.hidden = true;
  if (!(navigator.maxTouchPoints > 0 || matchMedia("(pointer: coarse)").matches)) return;
  const hasTilt = !!(window.isSecureContext && window.DeviceOrientationEvent);
  if (!hasTilt && !mountOrbit) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const disabled = () => reduced.matches || document.documentElement.dataset.reducedMotion === "1";
  const available = () => !disabled() && (intro
    ? host.dataset.mode === "3d" && !host.hasAttribute("data-paused")
    : host.dataset.sceneState !== "fallback" && !host.hasAttribute("data-tilt-paused"));
  node.innerHTML = `<button class="bcTiltSwitch" type="button" aria-label="Управление наклоном телефона" aria-pressed="false">
    ${phone}<span>Наклон</span><i aria-hidden="true"></i></button>
    <button class="bcTiltCenter" type="button" aria-label="Установить центр" title="Установить центр" hidden>${crosshair}</button>
    <span class="bcTiltTip" role="status" aria-live="polite" hidden></span>`;
  const button = node.querySelector<HTMLButtonElement>(".bcTiltSwitch")!;
  const center = node.querySelector<HTMLButtonElement>(".bcTiltCenter")!;
  const tip = node.querySelector<HTMLElement>(".bcTiltTip")!;
  button.hidden = !hasTilt;
  let timer = 0, tiltOn = false, orbitOn = false;
  const canCenterOrbit = () => node.dataset.orbit === "on" || node.dataset.orbit === "manual";
  function hint(text: string) {
    clearTimeout(timer);
    tip.textContent = text;
    tip.hidden = !text;
    if (text) timer = window.setTimeout(() => { tip.hidden = true; }, 3000);
  }
  const session = attachTilt({
    intro, available,
    paint(phase) {
      const on = phase === "on";
      node.dataset.tilt = phase;
      button.setAttribute("aria-pressed", String(on));
      button.setAttribute("aria-busy", String(phase === "asking" || phase === "calibrating"));
      tiltOn = on;
      center.hidden = !on && !canCenterOrbit();
      if (!orbitOn || phase !== "off") hint(messages[phase]);
    }
  });
  const orbit = mountOrbit?.((active, message) => {
    orbitOn = active;
    center.hidden = !tiltOn && !canCenterOrbit();
    hint(message);
  });
  const refresh = () => {
    if (disabled()) disableTilt(true);
    node.hidden = !available() || (!intro && host.dataset.sceneState !== "ready");
    session.refresh();
    orbit?.refresh();
  };
  const watcher = new MutationObserver(refresh);
  watcher.observe(host, { attributes:true, attributeFilter:intro ? ["data-mode","data-paused"] : ["data-scene-state","data-tilt-paused"] });
  watcher.observe(document.documentElement, { attributes:true, attributeFilter:["data-reduced-motion"] });
  reduced.addEventListener("change", refresh);
  button.onclick = () => { if (available()) void toggleTilt(); };
  center.onclick = () => {
    if (canCenterOrbit()) orbit?.center();
    if ((tiltOn && session.center()) || canCenterOrbit()) hint("Центр установлен");
  };
  refresh();
  return () => {
    watcher.disconnect();
    reduced.removeEventListener("change", refresh);
    clearTimeout(timer);
    orbit?.remove();
    session.remove();
    node.replaceChildren();
  };
}
