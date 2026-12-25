import { BALLCROWN_GAME_PATH, EVOFISH_GAME_PATH, GAMES_HUB_PATH } from "../lib/gameRoutes";

export const EXPERIENCE_CHAPTER_IDS = [
  "boot",
  "crown-chamber",
  "world-gate",
  "evofish-abyss",
  "crown-front-reactor",
  "network-core",
  "collection-vault",
  "identity-enter",
] as const;

export type ExperienceChapterId = (typeof EXPERIENCE_CHAPTER_IDS)[number];

export const EXPERIENCE_SCENE_IDS = [
  "crown-chamber",
  "world-gate",
  "evofish-abyss",
  "crown-front-reactor",
  "network-core",
  "collection-vault",
  "identity",
] as const;

export type ExperienceSceneId = (typeof EXPERIENCE_SCENE_IDS)[number];
export type ExperienceTone = "boot" | "crown" | "gate" | "ocean" | "tactical" | "network" | "vault" | "identity";
export type ExperienceLayout = "entry" | "hero-left" | "system-minimal" | "editorial-low-left" | "tactical-right" | "network-right" | "vault-left" | "final-center";

export type ExperienceActionConfig = {
  label: string;
  href: string;
  kind?: "primary" | "secondary" | "tactical";
  primaryTarget?: boolean;
};

export type ExperienceChapterConfig = {
  id: ExperienceChapterId;
  hash: string;
  index: string;
  label: string;
  eyebrow: string;
  title: string;
  body?: string;
  actions: readonly ExperienceActionConfig[];
  range: readonly [number, number];
  sceneId: ExperienceSceneId;
  tone: ExperienceTone;
  layout: ExperienceLayout;
  mobile?: {
    hideBody?: boolean;
    compactTitle?: boolean;
  };
};

export const EXPERIENCE_CHAPTERS: readonly ExperienceChapterConfig[] = [
  {
    id: "boot",
    hash: "boot",
    index: "00",
    label: "ENTRY",
    eyebrow: "Семь глав",
    title: "NEXUS READY",
    body: "От арены Ballcrown до глубин EvoFish. Листай вниз или выбери главу в меню.",
    actions: [],
    range: [0, 0.05],
    sceneId: "crown-chamber",
    tone: "boot",
    layout: "entry",
  },
  {
    id: "crown-chamber",
    hash: "crown",
    index: "01",
    label: "CROWN",
    eyebrow: "Арена и кампания",
    title: "Ballcrown",
    body: "Подбери снаряжение для бойца и выходи на арену.",
    actions: [
      { label: "Играть в Ballcrown", href: BALLCROWN_GAME_PATH, kind: "primary" },
      { label: "Другие миры", href: "#gate", kind: "secondary" },
    ],
    range: [0.05, 0.23],
    sceneId: "crown-chamber",
    tone: "crown",
    layout: "hero-left",
  },
  {
    id: "world-gate",
    hash: "gate",
    index: "02",
    label: "WORLD GATE",
    eyebrow: "Переход",
    title: "За гранью арены",
    actions: [],
    range: [0.23, 0.36],
    sceneId: "world-gate",
    tone: "gate",
    layout: "system-minimal",
    mobile: { hideBody: true, compactTitle: true },
  },
  {
    id: "evofish-abyss",
    hash: "evofish",
    index: "03",
    label: "EVOFISH",
    eyebrow: "EvoFish",
    title: "В глубину",
    body: "Исследуй океан и открывай новые формы для своего существа.",
    actions: [{ label: "Играть в EvoFish", href: EVOFISH_GAME_PATH, kind: "primary" }],
    range: [0.36, 0.52],
    sceneId: "evofish-abyss",
    tone: "ocean",
    layout: "editorial-low-left",
  },
  {
    id: "crown-front-reactor",
    hash: "crown-front",
    index: "04",
    label: "CROWN//FRONT",
    eyebrow: "CROWN//FRONT · Закрытая альфа",
    title: "На линии огня",
    body: "Перед первой операцией изучи управление и правила игры.",
    actions: [{ label: "К запуску", href: "/games/crown-front/", kind: "tactical" }],
    range: [0.52, 0.68],
    sceneId: "crown-front-reactor",
    tone: "tactical",
    layout: "tactical-right",
  },
  {
    id: "network-core",
    hash: "network",
    index: "05",
    label: "NETWORK",
    eyebrow: "Лобби",
    title: "Вместе в игре",
    actions: [{ label: "Перейти в лобби", href: "/lobby/", kind: "primary" }],
    range: [0.68, 0.81],
    sceneId: "network-core",
    tone: "network",
    layout: "network-right",
  },
  {
    id: "collection-vault",
    hash: "store",
    index: "06",
    label: "COLLECTION",
    eyebrow: "Коллекция",
    title: "Твой стиль",
    body: "Выбрать купленный скин или значок можно в профиле.",
    actions: [
      { label: "В магазин", href: "/store", kind: "primary" },
      { label: "Моя коллекция", href: "/account#gear-title", kind: "secondary" },
    ],
    range: [0.81, 0.92],
    sceneId: "collection-vault",
    tone: "vault",
    layout: "vault-left",
  },
  {
    id: "identity-enter",
    hash: "profile",
    index: "07",
    label: "IDENTITY",
    eyebrow: "Профиль",
    title: "Куда дальше?",
    body: "Выбери игру или настрой свой профиль.",
    actions: [
      { label: "Все игры", href: GAMES_HUB_PATH, kind: "primary", primaryTarget: true },
      { label: "Профиль", href: "/account", kind: "secondary" },
      { label: "Магазин", href: "/store", kind: "secondary" },
    ],
    range: [0.92, 1],
    sceneId: "identity",
    tone: "identity",
    layout: "final-center",
  },
] as const;

export const EXPERIENCE_STORY_HEIGHT = {
  desktopVh: 1000,
  mobileVh: 680,
  landscapeVh: 860,
  reducedVh: 430,
} as const;

export const EXPERIENCE_TRANSITION_RANGES = {
  crownToGate: [0.2, 0.27],
  gateToOcean: [0.33, 0.4],
  oceanToReactor: [0.49, 0.56],
  reactorToNetwork: [0.65, 0.72],
  networkToVault: [0.78, 0.84],
  vaultToIdentity: [0.89, 0.95],
} as const;

export const CHAPTER_BY_ID = new Map(EXPERIENCE_CHAPTERS.map((chapter) => [chapter.id, chapter]));
export const CHAPTER_BY_HASH = new Map(EXPERIENCE_CHAPTERS.map((chapter) => [chapter.hash, chapter]));
