import React, { useLayoutEffect, useRef, useState } from "react";
import { mountSwitch } from "../../appearance/switch";

export type PlatformHeaderProps = {
  active?: "games" | "sites" | "store" | "about" | "account";
};

const links = [
  { key: "games", href: "/games/", label: "Игры" },
  { key: "sites", href: "/sites/", label: "Сайты" },
  { key: "store", href: "/store", label: "Магазин" },
  { key: "about", href: "/about", label: "О проекте" },
  { key: "account", href: "/account", label: "Профиль" }
] as const;

export function Signature() {
  return (
    <>
      <svg viewBox="0 0 36 30" width="32" height="28" fill="none" aria-hidden="true">
        <path d="M3 7 10 13 18 2 26 13 33 7 29 24H7L3 7Z" stroke="currentColor" strokeWidth="1.7" />
        <path d="M7 28H29" stroke="currentColor" strokeWidth="1.7" />
      </svg>
      <span>BLACKCROWN</span>
    </>
  );
}

function PageMenu({ selected }: { selected?: PlatformHeaderProps["active"] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  useLayoutEffect(() => {
    const wide = matchMedia("(min-width: 881px)");
    const hide = () => dialog.current?.close();
    wide.addEventListener("change", hide);
    return () => wide.removeEventListener("change", hide);
  }, []);
  return (
    <>
      <button
        className="bcNavKey"
        aria-expanded={open}
        aria-label="Открыть меню"
        aria-haspopup="dialog"
        type="button"
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
      >
        <svg width="27" height="22" viewBox="0 0 27 22" aria-hidden="true">
          <path d="M1 7H26M1 15H26" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </button>
      <dialog
        className="bcPageMenu"
        aria-label="Разделы сайта"
        ref={dialog}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === dialog.current || (event.target as Element).closest("a")) dialog.current?.close();
        }}
      >
        <div>
          <div className="bcMenuBar">
            <a href="/" aria-label="BLACKCROWN — главная" className="bcMenuHome">
              <Signature />
            </a>
            <button aria-label="Закрыть меню" type="button" onClick={() => dialog.current?.close()}>
              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 3l18 18M21 3L3 21" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
          </div>
          <nav aria-label="Разделы BLACKCROWN">
            {links.map((link) => (
              <a key={link.key} href={link.href} aria-current={link.key === selected ? "page" : undefined}>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="bcMenuBottom">
            <a href="/support">Поддержка</a>
            <a href="/cart">Корзина</a>
          </div>
        </div>
      </dialog>
    </>
  );
}

export function PlatformHeader({ active }: PlatformHeaderProps) {
  const dial = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    if (dial.current) return mountSwitch(dial.current);
  }, []);
  const path = window.location.pathname;
  const home = path === "/" || /^\/spatial-preview\/?$/.test(path);
  const selected =
    active ??
    (path.startsWith("/sites")
      ? "sites"
      : path.startsWith("/account")
        ? "account"
        : path.startsWith("/store") || path.startsWith("/cart") || path.startsWith("/checkout")
          ? "store"
          : undefined);
  return (
    <header className={home ? "platHeader" : "platHeader bcPageHeader"}>
      <a className="platBrand" href="/" aria-label="BLACKCROWN — главная">
        <Signature />
      </a>
      <button ref={dial} className="bcDial" type="button" role="switch" aria-label="Дневной режим" />
      <nav className="platNav" aria-label="Основная навигация">
        {links.map((link) => (
          <a
            key={link.key}
            data-nav={link.key}
            href={link.href}
            aria-current={selected === link.key ? "page" : undefined}
          >
            {link.label}
            {link.key === "account" ? <span aria-hidden="true"> ↗</span> : null}
          </a>
        ))}
      </nav>
      {!home && <PageMenu selected={selected} />}
    </header>
  );
}
