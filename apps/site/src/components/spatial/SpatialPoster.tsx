import { useId, useSyncExternalStore } from "react";
import { isDay, observeDaylight } from "../../appearance/daylight";
import { SPATIAL_BRAND_MODEL } from "./brandModel";

const morning = {
  portraitPosterUrl: "/assets/daylight-v1/sun-skull-phone.webp",
  mediumPosterUrl: "/assets/daylight-v1/sun-skull-medium.webp",
  widePosterUrl: "/assets/daylight-v1/sun-skull-wide.webp",
};

// Keep the early paint and no-WebGL fallback matched to the selected studio.
export function SculpturePlate({ priority = true }: { priority?: boolean } = {}) {
  const light = useSyncExternalStore(observeDaylight, isDay, () => false);
  const plates = light ? morning : SPATIAL_BRAND_MODEL;
  return (
    <picture>
      <source media="(max-aspect-ratio:55/100)" srcSet={plates.portraitPosterUrl} />
      <source media="(max-aspect-ratio:92/100)" srcSet={plates.mediumPosterUrl} />
      <img className="spatialBrandPoster" src={plates.widePosterUrl} alt="" width="1440" height="900" {...{fetchpriority:priority?"high":"low"}} />
    </picture>
  );
}

/** Quiet background keeps the native interface complete before WebGL is available. */
export function SpatialPoster() {
  const id = useId().replace(/:/g, "");
  return (
    <svg className="spatialPoster" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`room-${id}`} x2="0" y2="1"><stop stopColor="#061014"/><stop offset=".6" stopColor="#060d14"/><stop offset="1" stopColor="#132a30"/></linearGradient>
        <radialGradient id={`light-${id}`}><stop stopColor="#79b9c6" stopOpacity=".25"/><stop offset="1" stopColor="#79b9c6" stopOpacity="0"/></radialGradient>
      </defs>
      <path fill={`url(#room-${id})`} d="M0 0h1600v1000H0z"/>
      <ellipse cx="1090" cy="430" rx="640" ry="480" fill={`url(#light-${id})`}/>
    </svg>
  );
}
