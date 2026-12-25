import { Signature } from "./platform/PlatformHeader";
import { minimalMotion } from "../appearance/daylight";

export function SiteFooter() {
  return (
    <footer className="bcColophon">
      <div>
        <a className="bcFooterBrand" href="/" aria-label="BLACKCROWN — главная">
          <Signature />
        </a>
        <span>© {new Date().getFullYear()}</span>
        <nav aria-label="Помощь и документы">
          <a href="/support">Поддержка</a>
          <a href="/privacy">Конфиденциальность</a>
          <a href="/terms">Условия использования</a>
        </nav>
        <button
          type="button"
          aria-label="В начало страницы"
          onClick={() => {
            (
              document.querySelector<HTMLElement>(".platHeader .platBrand") ??
              document.querySelector<HTMLElement>(".bcRouteView a")
            )?.focus({ preventScroll: true });
            window.scrollTo({ top: 0, behavior: minimalMotion() ? "instant" : "smooth" });
          }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M3 11L12 2L21 11M12 2V22" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>
      </div>
    </footer>
  );
}
export default SiteFooter;
