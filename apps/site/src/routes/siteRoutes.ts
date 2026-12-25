import React from "react";

import { SITE_ROUTE_METADATA, type SitePath } from "./routeMetadata";

const GamesCatalog = React.lazy(() => import("./GamesCatalog"));
const About = React.lazy(() => import("./pages/About").then((module) => ({ default: module.About })));
const Support = React.lazy(() => import("./pages/Support").then((module) => ({ default: module.Support })));
const Privacy = React.lazy(() => import("./pages/Privacy").then((module) => ({ default: module.Privacy })));
const Terms = React.lazy(() => import("./pages/Terms").then((module) => ({ default: module.Terms })));
const Store = React.lazy(() => import("./pages/Store").then((module) => ({ default: module.Store })));
const Cart = React.lazy(() => import("./pages/Cart").then((module) => ({ default: module.Cart })));
const Checkout = React.lazy(() => import("./pages/Checkout").then((module) => ({ default: module.Checkout })));
const CheckoutSuccess = React.lazy(() =>
  import("./pages/CheckoutSuccess").then((module) => ({ default: module.CheckoutSuccess })),
);
const Account = React.lazy(() => import("./pages/Account").then((module) => ({ default: module.Account })));
const TelegramLink = React.lazy(() =>
  import("./pages/TelegramLink").then((module) => ({ default: module.TelegramLink })),
);
const Admin = React.lazy(() => import("./pages/Admin").then((module) => ({ default: module.Admin })));
const NexusLab = React.lazy(() =>
  import("../components/nexus/NexusLabPage").then((module) => ({ default: module.NexusLabPage })),
);
const Sites = React.lazy(() => import("../studio/Showcase"));
const StudioEditor = React.lazy(() => import("../studio/Editor"));
const SpatialHome = React.lazy(() => import("./SpatialHome"));

const components: Record<SitePath, React.ComponentType> = {
  "/": SpatialHome,
  "/games": GamesCatalog,
  "/sites": Sites,
  "/admin/sites": StudioEditor,
  "/about": About,
  "/support": Support,
  "/privacy": Privacy,
  "/terms": Terms,
  "/store": Store,
  "/cart": Cart,
  "/checkout": Checkout,
  "/checkout/success": CheckoutSuccess,
  "/account": Account,
  "/account/telegram": TelegramLink,
  "/admin": Admin,
};

const coreRoutes = SITE_ROUTE_METADATA.map((route) => ({
  ...route,
  component: components[route.path],
}));

export const SITE_ROUTES = [
  ...coreRoutes,
  {
    path: "/spatial-preview" as const,
    component: () => React.createElement(SpatialHome, { exhibition: true }),
    metadata: {
      title: "BLACKCROWN — Пространство игровых миров",
      description: "Корона BLACKCROWN и реальные игры платформы в пространственной сцене.",
      chrome: { dock: false, footer: true, music: false },
      noIndex: true,
    },
  },
  {
    path: "/nexus-lab" as const,
    component: NexusLab,
    metadata: {
      title: "Сцена короны — BLACKCROWN",
      description: "Необязательная иммерсивная сцена BLACKCROWN.",
      chrome: { dock: false, footer: false, music: false },
      noIndex: true,
    },
  },
];
const routeByPath = new Map<string, (typeof SITE_ROUTES)[number]>(SITE_ROUTES.map((route) => [route.path, route]));

export function getRouteDefinition(path: string) {
  return routeByPath.get(path);
}

export { isExternalAppPath, isSitePath, SITE_PATHS } from "./routeMetadata";
export type { SitePath } from "./routeMetadata";
