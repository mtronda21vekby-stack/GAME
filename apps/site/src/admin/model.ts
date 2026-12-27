import { editions, publicUrl, type Project } from "../studio/model";

export function destination(item: Project) {
  return editions.find((p) => p.id === item.id && p.url === item.url)?.url || publicUrl(item.url);
}
export function projectImage(path: unknown): path is string {
  return typeof path === "string" && /^\/(?:assets\/|studio\/|api\/admin\/studio\?)/.test(path);
}
export function isProject(value: unknown): value is Project {
  const p = value as Project;
  return (
    !!p &&
    typeof p.id === "string" &&
    typeof p.title === "string" &&
    typeof p.summary === "string" &&
    typeof p.year === "number" &&
    typeof p.published === "boolean" &&
    (p.kind === "site" || p.kind === "template") &&
    projectImage(p.cover) &&
    typeof p.url === "string" &&
    Boolean(destination(p))
  );
}
export const measures = ["Шаблоны", "Сайты", "В каталоге"];
export const filters = ["template", "site", "published"] as const;
export type ProjectFilter = "all" | (typeof filters)[number];
export function includesProject(item: Project, filter: ProjectFilter) {
  if (filter === "published") return item.published;
  return filter === "all" || item.kind === filter;
}
export function portions(items: Project[], index: number) {
  const count = items.filter((x) => includesProject(x, filters[index])).length;
  return {
    count,
    total: items.length,
    percent: items.length ? Math.round((count * 100) / items.length) : null,
  };
}
export function dialValue(from: number, to: number, t: number) {
  return from + (to - from) * (1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3));
}
export const cycle = (index: number, length: number) => (length ? ((index % length) + length) % length : 0);
