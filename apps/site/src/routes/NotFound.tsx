import React from "react";
import { SiteHeader } from "../components/SiteHeader";
import "./pages/information.css";

export function NotFound({ requestedPath }: { requestedPath: string }) {
  return (
    <div className="bcInfo">
      <SiteHeader />
      <main className="bcInfoSheet bcMissing">
        <svg className="bcFracture" viewBox="0 0 410 180" role="img" aria-label="Ошибка 404">
          <defs>
            <linearGradient id="bcSilver" x1="161" y1="0" x2="233" y2="180" gradientUnits="userSpaceOnUse">
              <stop stopColor="#ae96f1" />
              <stop offset=".28" stopColor="var(--wing-edge)" />
              <stop offset=".61" stopColor="#76629c" />
              <stop offset=".72" stopColor="#e6dcff" />
              <stop offset="1" stopColor="#8160b2" />
            </linearGradient>
            <path id="bcFour" d="M0 104 69 6h48v93h15v30h-15v45H78v-45H0ZM78 99V48L42 99Z" fillRule="evenodd" />
            <g id="bcStatus" fill="url(#bcSilver)">
              <use href="#bcFour" x="3" />
              <path fillRule="evenodd" d="M138 90Q138 3 204 3T270 90T204 177T138 90ZM178 90Q178 145 204 145T230 90T204 35T178 90Z" />
              <use href="#bcFour" x="271" />
            </g>
            <clipPath id="bcUpper"><path d="M0 0h410v54L0 103Z" /></clipPath>
            <clipPath id="bcLower"><path d="M0 107 410 58v122H0Z" /></clipPath>
          </defs>
          <use href="#bcStatus" clipPath="url(#bcUpper)" />
          <use href="#bcStatus" clipPath="url(#bcLower)" />
        </svg>
        <div>
          <h1>Маршрут не найден</h1>
          <p>По адресу <code>{requestedPath}</code> нет страницы. Возможно, ссылка устарела.</p>
          <div className="bcInfoActions">
            <a href="/" className="bcInfoPriority">На главную <span aria-hidden="true">↗</span></a>
            <a href="/support">Поддержка <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </main>
    </div>
  );
}
