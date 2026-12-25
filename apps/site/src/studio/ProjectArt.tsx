import React from "react";
import { SPATIAL_BRAND_MODEL } from "../components/spatial/brandModel";
import type { Project } from "./model";
import "./art.css";

export function ProjectArt({
  project,
  phone = false,
  lazy = false,
  animate = false
}: {
  project: Project;
  phone?: boolean;
  lazy?: boolean;
  animate?: boolean;
}) {
  const split = project.id === "blackcrown";
  const loading = lazy ? "lazy" : "eager";
  return (
    <span
      className="bcWorkArt"
      data-split={split || undefined}
      data-morph={animate || undefined}
      data-phone={phone || undefined}
      aria-hidden="true"
    >
      <img
        alt=""
        loading={loading}
        decoding="async"
        draggable="false"
        src={phone && project.phone ? project.phone : project.cover}
      />
      {split && (
        <>
          <img
            alt=""
            loading={loading}
            decoding="async"
            draggable="false"
            src={phone ? SPATIAL_BRAND_MODEL.portraitPosterUrl : "/studio/chapters/skull.webp"}
          />
          <i />
        </>
      )}
    </span>
  );
}

export function Arrow({ side = "out" }: { side?: "left" | "right" | "out" }) {
  return (
    <svg
      className={"bcWorkArrow bcArrow-" + side}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M2 12H21M12 3l9 9-9 9" />
    </svg>
  );
}
