import { useEffect, useRef, useState } from "react";

export type MotionInput = { files: File[]; title: string };
export const demo: MotionInput = { files: [], title: "" };
type StudioView = "idle" | "select" | "working" | "finished" | "error";
type StudioMessage =
  | { type: "progress"; value: number; stage: string }
  | { type: "preview"; frame: ImageBitmap }
  | { type: "done"; blob: Blob }
  | { type: "error"; message: string };

export function validatePhotos(files: readonly File[]) {
  if (files.length < 5 || files.length > 10) return "Нужно от 5 до 10 снимков.";
  if (files.some((file) => file.size > 25 * 1024 * 1024))
    return "Размер каждого файла до 25 МБ.";
  if (files.some((file) => !/^image\/(jpeg|png|webp)$/.test(file.type)))
    return "Выбери файлы JPG, PNG или WebP.";
  return "";
}

// Only a running build owns a worker. Closing cancels both inference and encoding.
// Keep the last successful movie available until it is replaced or we leave home.
export function useMotionStudio() {
  const worker = useRef<Worker | null>(null);
  const last = useRef<{ url: string; input: MotionInput } | null>(null);
  const preview = useRef<HTMLCanvasElement>(null);
  const [view, setView] = useState<StudioView>("idle");
  const [input, setInput] = useState(demo);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState({ stage: "", value: 0 });
  const [movie, setMovie] = useState("");

  function stop() {
    worker.current?.terminate();
    worker.current = null;
  }

  useEffect(
    () => () => {
      stop();
      if (last.current) URL.revokeObjectURL(last.current.url);
    },
    []
  );

  function choose(files: FileList | null) {
    if (!files?.length) return;
    const photos = Array.from(files);
    const validation = validatePhotos(photos);
    setError(validation);
    setInput((current) => ({ ...current, files: validation ? [] : photos }));
  }

  function build(job: MotionInput) {
    if (worker.current) return;
    setInput(job);
    setView("working");
    setError("");
    setProgress({ stage: "Подготовка студии", value: 0 });
    function fail(message: string) {
      stop();
      setError(message);
      setView("error");
    }
    try {
      const task = new Worker("/motion/studio.worker.mjs", { type: "module" });
      worker.current = task;
      task.onmessage = ({ data }: MessageEvent<StudioMessage>) => {
        if (data.type === "preview") {
          try {
            if (worker.current === task)
              preview.current?.getContext("2d")?.drawImage(data.frame, 0, 0);
          } finally {
            data.frame.close();
          }
          return;
        }
        if (worker.current !== task) return;
        switch (data.type) {
          case "progress":
            setProgress({ stage: data.stage, value: Math.floor(data.value) });
            break;
          case "error":
            fail(data.message);
            break;
          case "done": {
            if (!data.blob.size) return fail("Получен пустой файл. Повтори сборку.");
            const url = URL.createObjectURL(data.blob);
            if (last.current) URL.revokeObjectURL(last.current.url);
            last.current = { url, input: job };
            stop();
            setMovie(url);
            setView("finished");
            break;
          }
        }
      };
      task.onerror = () => {
        if (worker.current === task)
          fail("Не удалось запустить студию. Проверь соединение и повтори.");
      };
      task.postMessage(job);
    } catch {
      fail(
        "В этом браузере недоступен локальный экспорт. Попробуй Chrome на компьютере."
      );
    }
  }

  function openMovie() {
    if (!last.current) return build(demo);
    setInput(last.current.input);
    setView("finished");
  }

  function reset(next: "idle" | "select") {
    stop();
    setInput(demo);
    setError("");
    setView(next);
  }

  return {
    view,
    input,
    preview,
    progress,
    error,
    movie,
    choose,
    build,
    openMovie,
    rename: (title: string) => setInput((current) => ({ ...current, title })),
    pick: () => reset("select"),
    close: () => reset("idle")
  };
}
