export type ProjectKind = "site" | "template";

export type Project = {
  id: string;
  title: string;
  summary: string;
  kind: ProjectKind;
  year: number;
  url: string;
  cover: string;
  phone?: string;
  published: boolean;
  revision: number;
};

export const labels = { site: "Сайт", template: "Шаблон" };

export const editions: Project[] = [
  {
    id: "blackcrown",
    title: "BLACKCROWN",
    kind: "site",
    year: 2026,
    summary: "Ариса разбивает стекло. За ним — корона, игровые миры и лаборатория жидкого металла.",
    url: "/",
    cover: "/assets/arisa-v5/portrait1440-FCRIWUJ2.webp",
    phone: "/assets/arisa-v5/open390-OCDEZ3QJ.webp",
    published: true,
    revision: 0
  },
  {
    id: "forma",
    title: "FORMA",
    kind: "template",
    year: 2026,
    summary: "Портфолио архитектурного ателье. Три пространства, мягкий свет и галерея во весь экран.",
    url: "/studio/forma/",
    cover: "/studio/images/forma.webp",
    phone: "/studio/images/forma-phone.webp",
    published: true,
    revision: 0
  },
  {
    id: "phase",
    title: "PHASE",
    kind: "template",
    year: 2026,
    summary: "Страница музыкального релиза. Переключай треки и смотри, как меняется рисунок обложки.",
    url: "/studio/phase/",
    cover: "/studio/images/phase.webp",
    phone: "/studio/images/phase-phone.webp",
    published: true,
    revision: 0
  }
];

export function isEdition(id: string) {
  return editions.some((project) => project.id === id);
}

export function publicUrl(input: string) {
  if (!/^https:\/\//i.test(input) || /[\s\\]/.test(input)) return "";
  try {
    const url = new URL(input);
    if (
      url.username ||
      url.password ||
      !url.hostname.includes(".") ||
      /(^|\.)(localhost|local|internal)$/i.test(url.hostname) ||
      /^\d+\.\d+\.\d+\.\d+$/.test(url.hostname)
    )
      return "";
    return url.href;
  } catch {
    return "";
  }
}

export function matchProjects(works: Project[], filter: ProjectKind | "all", query: string) {
  const term = query.trim().toLocaleLowerCase("ru");
  return works.filter(
    (work) =>
      (filter === "all" || filter === work.kind) &&
      (!term || [work.title, work.summary, work.year].join(" ").toLocaleLowerCase("ru").includes(term))
  );
}

export const countLabel = (value: number) => String(value).padStart(2, "0");
