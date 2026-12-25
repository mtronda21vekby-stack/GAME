import { useEffect, useState } from "react";
import { editions, publicUrl, type Project } from "./model";

export function useShowcase(enabled = true) {
  const [items, setItems] = useState(editions);
  const [status, setStatus] = useState<"pending" | "ready" | "offline">("pending");
  useEffect(() => {
    if (!enabled) return;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7000);
    let current = true;
    fetch("/api/studio", { credentials: "omit", cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error();
        const body = await response.json();
        if (!body.ok || !Array.isArray(body.projects)) throw new Error();
        if (current) {
          setItems(
            body.projects.filter(
              (project: Project) =>
                project.published &&
                (editions.some((item) => item.id === project.id && item.url === project.url) ||
                  publicUrl(project.url))
            )
          );
          setStatus("ready");
        }
      })
      .catch(() => {
        if (current) setStatus("offline");
      })
      .finally(() => clearTimeout(timer));
    return () => {
      current = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, [enabled]);
  return { items, status };
}
