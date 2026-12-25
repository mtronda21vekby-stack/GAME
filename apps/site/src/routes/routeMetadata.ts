export const SITE_PATHS = [
  "/",
  "/games",
  "/sites",
  "/admin/sites",
  "/about",
  "/support",
  "/privacy",
  "/terms",
  "/store",
  "/cart",
  "/checkout",
  "/checkout/success",
  "/account",
  "/account/telegram",
  "/admin",
] as const;

export type SitePath = (typeof SITE_PATHS)[number];

export function normalizePath(pathname: string) {
  const path = pathname.split("?")[0].split("#")[0] || "/";
  return path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
}

export type RouteChrome = {
  dock: boolean;
  footer: boolean;
  music: boolean;
};

export type RouteMetadataDefinition = {
  path: SitePath;
  metadata: {
    title: string;
    description: string;
    chrome: RouteChrome;
    noIndex?: boolean;
  };
};

const standardChrome: RouteChrome = { dock: false, footer: true, music: false };
const focusedChrome: RouteChrome = { dock: false, footer: false, music: false };

export const SITE_ROUTE_METADATA: readonly RouteMetadataDefinition[] = [
  {
    path: "/",
    metadata: {
      title: "BLACKCROWN — Игры, сайты и шаблоны",
      description: "Игровые миры, интерактивные сайты и шаблоны BLACKCROWN. От сцены с Норой до лаборатории жидкого металла.",
      chrome: standardChrome,
    },
  },
  {
    path: "/sites",
    metadata: {
      title: "Сайты и шаблоны — BLACKCROWN",
      description: "Коллекция авторских сайтов и интерактивных веб-шаблонов BLACKCROWN. Выберите проект и откройте его в браузере.",
      chrome: standardChrome,
    },
  },
  {
    path: "/admin/sites",
    metadata: {
      title: "Редактор витрины — BLACKCROWN",
      description: "Управление проектами BLACKCROWN.",
      chrome: focusedChrome,
      noIndex: true,
    },
  },
  {
    path: "/games",
    metadata: {
      title: "Игры — BLACKCROWN",
      description: "Играй в Ballcrown, EvoFish Next, Quiet Valley и CROWN//FRONT в браузере.",
      chrome: standardChrome,
    },
  },
  {
    path: "/about",
    metadata: {
      title: "О проекте — BLACKCROWN",
      description: "Игры, сайты и интерактивные эксперименты BLACKCROWN.",
      chrome: standardChrome,
    },
  },
  {
    path: "/support",
    metadata: {
      title: "Поддержка — BLACKCROWN",
      description: "Помощь с аккаунтом, покупками и игровыми продуктами BLACKCROWN.",
      chrome: standardChrome,
    },
  },
  {
    path: "/privacy",
    metadata: {
      title: "Политика конфиденциальности — BLACKCROWN",
      description: "Политика конфиденциальности BLACKCROWN.",
      chrome: standardChrome,
    },
  },
  {
    path: "/terms",
    metadata: {
      title: "Условия использования — BLACKCROWN",
      description: "Условия использования сервисов BLACKCROWN.",
      chrome: standardChrome,
    },
  },
  {
    path: "/store",
    metadata: {
      title: "Магазин — BLACKCROWN",
      description: "Каталог цифровых предметов и игровых миров BLACKCROWN.",
      chrome: standardChrome,
    },
  },
  {
    path: "/cart",
    metadata: {
      title: "Корзина — BLACKCROWN",
      description: "Корзина цифровых предметов BLACKCROWN.",
      chrome: standardChrome,
      noIndex: true,
    },
  },
  {
    path: "/checkout",
    metadata: {
      title: "Оформление заказа — BLACKCROWN",
      description: "Серверная проверка и тестовое оформление заказа BLACKCROWN.",
      chrome: focusedChrome,
      noIndex: true,
    },
  },
  {
    path: "/checkout/success",
    metadata: {
      title: "Статус заказа — BLACKCROWN",
      description: "Статус выполнения заказа BLACKCROWN.",
      chrome: focusedChrome,
      noIndex: true,
    },
  },
  {
    path: "/account",
    metadata: {
      title: "Профиль — BLACKCROWN",
      description: "Профиль, коллекция и доступы игрока BLACKCROWN.",
      chrome: standardChrome,
      noIndex: true,
    },
  },
  {
    path: "/account/telegram",
    metadata: {
      title: "Привязка Telegram — BLACKCROWN",
      description: "Защищённая привязка Telegram-бота к аккаунту BLACKCROWN.",
      chrome: focusedChrome,
      noIndex: true,
    },
  },
  {
    path: "/admin",
    metadata: {
      title: "Администрирование — BLACKCROWN",
      description: "Административная консоль BLACKCROWN.",
      chrome: focusedChrome,
      noIndex: true,
    },
  },
] as const;

const metadataByPath = new Map<string, RouteMetadataDefinition>(SITE_ROUTE_METADATA.map((route) => [route.path, route]));

export function getSiteRouteMetadata(path: string) {
  return metadataByPath.get(path);
}

export function isSitePath(path: string): path is SitePath {
  return metadataByPath.has(path);
}

export function isExternalAppPath(path: string) {
  path = normalizePath(path);
  return (
    path.startsWith("/studio/") ||
    path === "/game" ||
    path.startsWith("/game/") ||
    path === "/lobby" ||
    path.startsWith("/lobby/") ||
    path.startsWith("/games/")
  );
}
