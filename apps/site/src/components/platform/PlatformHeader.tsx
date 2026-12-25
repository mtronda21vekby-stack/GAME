import React, { useLayoutEffect, useRef } from "react";
import { mountSwitch } from "../../appearance/switch";

export type PlatformHeaderProps = {
  active?: "games" | "sites" | "store" | "about" | "account";
  children?: React.ReactNode;
};

const links = [
  { key: "games", href: "/games/", label: "Игры" },
  { key: "sites", href: "/sites/", label: "Сайты" },
  { key: "store", href: "/store", label: "Магазин" },
  { key: "about", href: "/about", label: "О проекте" },
  { key: "account", href: "/account", label: "Профиль" },
] as const;

export function PlatformHeader({ active, children }: PlatformHeaderProps) {
  const dial = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    if (dial.current) return mountSwitch(dial.current);
  }, []);
  const path = window.location.pathname;
  const selected = active ?? (path.startsWith("/sites") ? "sites" : path.startsWith("/account") ? "account" : path === "/store" || path === "/cart" || path.startsWith("/checkout") ? "store" : path === "/about" ? "about" : path === "/games" || path === "/games/" ? "games" : undefined);
  return (
    <header className="platHeader">
      <a className="platBrand" href="/" aria-label="BLACKCROWN — главная">
        <svg viewBox="0 0 36 30" width="32" height="28" fill="none" aria-hidden="true"><path d="M3 7 10 13 18 2 26 13 33 7 29 24H7L3 7Z" stroke="currentColor" strokeWidth="1.7"/><path d="M8 28H28" stroke="currentColor" strokeWidth="1.7"/></svg>
        <span>BLACKCROWN<small>INDEPENDENT WORLDS</small></span>
      </a>
      <button ref={dial} className="bcDial" type="button" role="switch" aria-label="Дневной режим" />
      <nav className="platNav" aria-label="Основная навигация">
        {links.map(link => <a key={link.key} data-nav={link.key} href={link.href} aria-current={selected === link.key ? "page" : undefined}>{link.label}{link.key === "account" ? <span aria-hidden="true"> ↗</span> : null}</a>)}
      </nav>
      {children ? <div className="platHeaderActions">{children}</div> : null}
    </header>
  );
}
