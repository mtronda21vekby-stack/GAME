// Content-addressed files from the Nora player build. The HTML preloader
// and the interactive player must request the same module and cover.
export const playerURL = "/assets/arisa-v5/intro-glass-99e580d13d6c.js";
export const noraPosters = {
  night: [
    "/assets/arisa-v5/cover390-HPLUTBSM.webp",
    "/assets/arisa-v5/cover768-6GTE6FDX.webp",
    "/assets/arisa-v5/cover1440-K3W55INT.webp"
  ],
  day: [390, 768, 1440].map((width) => "/assets/daylight-v1/sun-cover" + width + ".webp")
};
