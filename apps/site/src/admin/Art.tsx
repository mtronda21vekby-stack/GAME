import React, { useId } from "react";

const paths = {
  home: "M3 20V10L12 3l9 7v10h-6v-6H9v6z",
  crown: "M2 6l5 4 5-7 5 7 5-4-2 12H4z M5 21h14",
  reports: "M11 3a9 9 0 1 0 10 10H11z M15 2v7h7a9 9 0 0 0-7-7Z",
  projects: "M3 4h7v7H3z M14 4h7v7h-7z M3 15h7v5H3z M14 15h7v5h-7z",
  content: "M14 3H5a1 1 0 0 0-1 1v16q0 1 1 1h14q1 0 1-1V9z M14 3v6h6 M8 12h8 M8 16h6",
  media:
    "M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2Z M3 17l5-5 4 4 4-6 5 6 M10 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0",
  copies: "M3 7h18V3H3z M5 7v13h14V7 M10 11h4",
  tools: "M13 2L4 14h7l-1 8 10-13h-8z",
  settings:
    "M3 7h4m4 0h10 M3 17h11m4 0h3 M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0 M18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
  refresh: "M4 11a8 8 0 0 1 13-5l3 3m0-6v6h-6 M20 13a8 8 0 0 1-13 5l-3-3m0 6v-6h6",
  find: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6",
  down: "M6 9l6 6 6-6",
  collapse: "M5 8l7 7 7-7",
  open: "M13 4h7v7 M20 4L10 14 M10 5H5q-1 0-1 1v13q0 1 1 1h13q1 0 1-1v-5",
  catalogue: "M4 8h16q2 0 2 2v9q0 2-2 2H4q-2 0-2-2v-9q0-2 2-2Z M8 8V5q0-2 2-2h4q2 0 2 2v3 M2 12q10 5 20 0",
  globe: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M2 12h20 M12 2q-9 10 0 20 9-10 0-20",
  check: "M5 12l5 5L20 6",
  plus: "M12 4v16M4 12h16",
  close: "M5 5l14 14M5 19L19 5",
  motion: "M3 12h4l3-9 4 18 3-9h4",
  shuffle: "M3 6h2C12 6 12 18 18 18h3m-3-3 3 3-3 3 M3 18h2q2 0 4-3 M15 8q1-2 3-2h3m-3-3 3 3-3 3",
  loop: "M6 8l3-3-3-3 M9 5H7a5 5 0 0 0-5 5v4a5 5 0 0 0 5 5h2 M18 16l-3 3 3 3 M15 19h2a5 5 0 0 0 5-5v-4a5 5 0 0 0-5-5h-2",
  contrast: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 2v20M9 3v18M6 5v14M3 8v8",
  clock: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 6v6l4 2",
  logout: "M10 4H4v16h6 M10 12h11m-5-5 5 5-5 5",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",
  next: "M6 5l10 7-10 7z M18 5h1v14h-1z",
  previous: "M18 5 8 12l10 7z M5 5h1v14H5z",
  shop: "M4 7h16l1 14H3L4 7ZM8 10V6a4 4 0 0 1 8 0v4",
  games:
    "M3 10C4 5 6 5 9 6l3 1 3-1c3-1 5-1 6 4l1 6c.5 3-2 4-4 2l-3-3H9l-3 3c-2 2-4.5 1-4-2z M6 11h4 M8 9v4M16 12h.2M18 10h.2",
  help: "M4 12a8 8 0 0 1 16 0 M4 12h3v7H5q-2 0-2-2v-3q0-2 1-2 M20 12h-3v7h2q2 0 2-2v-3q0-2-1-2 M19 19q0 3-7 3",
  menu: "M4 8h16 M4 16h16",
  export: "M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",
  shield: "M12 2c3 2 6 3 9 3v6c0 5-4 9-9 11-5-2-9-6-9-11V5c3 0 6-1 9-3 M8 12l3 3 5-6",
} as const;
export type Glyph = keyof typeof paths;
export function Icon({ name, size = 19 }: { name: Glyph; size?: number }) {
  const solid = ["next", "previous"].includes(name);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill={solid ? "currentColor" : "none"}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={solid ? 1 : 1.7}
    >
      <path d={paths[name]} />
    </svg>
  );
}

export function Slides() {
  return (
    <span className="bcroom-photos" aria-hidden="true">
      <i />
      <i />
      <i>
        <b />
        <em />
      </i>
    </span>
  );
}
export function Lamp() {
  const id = useId().replaceAll(":", "");
  return (
    <svg aria-hidden="true" className="bcroom-lamp" viewBox="0 0 110 104">
      <defs>
        <linearGradient id={id + "s"}>
          <stop stopColor="#7f644b" />
          <stop offset=".19" stopColor="#efc784" />
          <stop offset=".3" stopColor="#fff4cf" />
          <stop offset=".53" stopColor="#e5b16f" />
          <stop offset=".75" stopColor="#955e35" />
          <stop offset="1" stopColor="#dea45f" />
        </linearGradient>
        <radialGradient id={id + "a"} cx=".34" cy=".09" r=".87">
          <stop stopColor="#fffefa" />
          <stop offset=".44" stopColor="#ffe7bf" />
          <stop offset=".9" stopColor="#e1954f" />
          <stop offset="1" stopColor="#9f633a" />
        </radialGradient>
        <radialGradient id={id + "b"}>
          <stop stopColor="#fff" />
          <stop offset="1" stopColor="#ffe7af" />
        </radialGradient>
      </defs>
      <ellipse cx="55" cy="90" rx="26" ry="6" fill="#473423" />
      <path d="M29 89Q29 83 50 81V39h10v42q21 2 21 8c-1 7-51 7-52 0" fill={"url(#" + id + "s)"} />
      <path d="M9 52a46 43 0 0 1 92 0Q100 59 55 59T9 52" fill={"url(#" + id + "a)"} />
      <ellipse cx="55" cy="52" rx="45" ry="5.5" fill={"url(#" + id + "b)"} />
      <path
        d="M17 36Q28 14 53 13"
        fill="none"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        opacity=".88"
      />
    </svg>
  );
}
export function Sky({ night }: { night: boolean }) {
  return (
    <span className="bcroom-sky" aria-hidden="true">
      <i className={night ? "night" : ""} />
      <b />
      <em />
    </span>
  );
}
