import React from "react";
import { PlatformHeader } from "./platform/PlatformHeader";
import type { StoreItem } from "../lib/store";
import "../styles/shop.css";

type ShopProps = {
  step: "store" | "cart" | "checkout" | "success";
  title: string;
  count?: number;
  children: React.ReactNode;
};

export function ShopLayout({ step, title, count, children }: ShopProps) {
  return (
    <main className="bcCommercePage bcShop" data-commerce-page={step}>
      <PlatformHeader active="store" />
      <div className="bcShopContent">
        <header className="bcShopHead">
          {step !== "store" && (
            <a href={step === "checkout" ? "/cart" : "/store"} className="bcShopBack">
              <span aria-hidden="true">←</span>
              {step === "checkout" ? "Назад в корзину" : "В магазин"}
            </a>
          )}
          <h1>{title}</h1>
          {step === "store" && (
            <a className="bcShopBag bcCommerceBrand" href="/cart">
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M4.5 7.5h15L21 21H3L4.5 7.5Z M8 10V6a4 4 0 1 1 8 0v4" />
              </svg>
              Корзина <span>{count}</span>
            </a>
          )}
        </header>
        {children}
      </div>
    </main>
  );
}

export function ShopEmpty({ title, text, children }: { title: string; text: string; children?: React.ReactNode }) {
  return (
    <section className="bcShopEmpty">
      <h2>{title}</h2>
      <p>{text}</p>
      <div className="bcShopActions">
        {children ?? (
          <a href="/store" className="bcShopAction">
            Открыть магазин
          </a>
        )}
      </div>
    </section>
  );
}

export function categoryName(item: StoreItem) {
  return { skins: "Скин", badges: "Значок", bundles: "Набор" }[item.category];
}

export function rarityName(item: StoreItem) {
  return { common: "Обычный", rare: "Редкий", epic: "Эпический", legendary: "Легендарный" }[item.rarity];
}

// The sheet is ruled by cubic curves. Endpoints and tangents move at
// different rates, revealing the crease through the density of the strokes.
function silk(id: string, t: number) {
  const turn = Math.sin(t * Math.PI);
  switch (id) {
    case "skin_neon_rush":
      return `M-12 ${245 - 86 * t} C${160 - 25 * t} ${209 - 106 * t},${160 + 70 * t} ${98 + 111 * t},${246 + 12 * t} ${75 + 95 * t} S302 ${44 + 67 * t},430 ${-52 + 97 * t}`;
    case "skin_ocean_glass":
      return `M-12 ${39 + 124 * t} C${92 + 84 * t} ${78 + 191 * t},${126 - 92 * t} ${256 - 76 * turn},${221 + 15 * t} ${129 + 45 * t} S${353 - 100 * t} ${53 + 162 * t},430 ${76 + 177 * t}`;
    case "skin_solar_arc":
      return `M${-40 + 82 * t} 282 C${65 + 179 * t} ${30 + 170 * t},${272 + 199 * t} ${228 - 225 * t},${300 + 16 * t} ${114 - 38 * t} C${244 - 32 * t} ${-48 + 88 * t},${170 + 32 * t} ${102 - 88 * t},${135 + 105 * t} ${-44 + 311 * t}`;
    default:
      return `M-20 ${237 - 181 * t} C${101 + 52 * t} ${216 - 239 * t},${114 + 86 * t} ${-110 + 308 * t},${200 + 25 * t} ${87 + 78 * t} S${297 + 55 * t} ${123 - 151 * t},436 ${22 + 150 * t}`;
  }
}

export const Sample = React.memo(function Sample({ item }: { item: StoreItem }) {
  const key = React.useId().replace(/:/g, "");
  const foil = "url(#" + key + ")";
  const shape =
    item.category === "badges" ? "M0 -94 L76 -43 L64 38 L0 98 L-64 38 L-76 -43 Z" : "M0 -63 L118 0 L0 63 L-118 0 Z";
  return (
    <span
      className="bcSample"
      aria-hidden="true"
      style={{ backgroundImage: item.art.glow + "," + item.art.gradient }}
    >
      <svg viewBox="0 0 400 254" fill="none" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={key} x1="0%" x2="100%" y1="17%" y2="46%">
            <stop stopColor="#fff" stopOpacity=".32" />
            <stop offset=".25" stopColor="#fff" />
            <stop offset=".39" stopColor="#16052d" stopOpacity=".67" />
            <stop offset=".52" stopColor="#dcebff" stopOpacity=".65" />
            <stop offset=".72" stopColor="#fff" />
            <stop offset=".85" stopColor="#140433" stopOpacity=".55" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
        </defs>
        {item.category === "skins" ? (
          <g stroke={foil}>
            {Array.from({ length: 93 }, (_, i) => (
              <path key={i} strokeWidth={i % 23 === 0 ? 1.6 : 0.83} d={silk(item.id, i / 92)} />
            ))}
          </g>
        ) : (
          <g transform="translate(200 127)" stroke={foil}>
            {Array.from({ length: 28 }, (_, i) => (
              <path
                d={shape}
                key={i}
                transform={
                  item.category === "badges"
                    ? `scale(${1 - i * 0.019}) rotate(${item.id === "badge_founder" ? 0 : i * 1.95})`
                    : `translate(0 ${41 - i * 3}) rotate(${item.id === "bundle_elite" ? i * 1.08 : 0})`
                }
                strokeWidth={i % 9 === 0 ? 2 : 1}
                fill={i % 9 === 0 ? "#101022" : "none"}
                fillOpacity=".29"
              />
            ))}
            <path
              d="M-24 -11 -12 -3 0 -18 12 -3 24 -11 17 12H-17Z M-16 18H16"
              stroke="#fff"
              strokeWidth="2.5"
              fill="#160e2a"
            />
          </g>
        )}
      </svg>
    </span>
  );
});
