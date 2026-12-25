import { defineConfig } from "vite";
import { noraPosters, playerURL } from "./src/noraAssets";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const threeRuntimeFacade = fileURLToPath(new URL("./src/experience/vendor/three-runtime.ts", import.meta.url));
const siteBuild = (() => {
  if (process.env.VITE_APP_COMMIT || process.env.GITHUB_SHA) return process.env.VITE_APP_COMMIT || process.env.GITHUB_SHA!;
  try {
    const sha = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
    const dirty = execFileSync("git", ["status", "--porcelain", "--untracked-files=no"], { encoding: "utf8" }).trim();
    return sha + (dirty ? "-local" : "");
  } catch { return "local"; }
})();

export default defineConfig({
  plugins: [react(), {
    name: "blackcrown-studio-static-entries",
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        req.url = req.url?.replace(/^(\/studio\/(?:forma|phase)\/)(?=\?|$)/, "$1index.html");
        next();
      });
    },
  }, {
    name: "blackcrown-build-identity",
    transformIndexHtml: () => [
      { tag: "meta", attrs: { name: "bc-site-build", content: siteBuild }, injectTo: "head" },
      { tag: "script", injectTo: "head", children: `
      // Match the saved setting before the cover, stylesheet and player arrive.
      (function () {
        var day = false;
        try { day = localStorage.getItem("bc.appearance.v1") === "day"; } catch (_) {}
        document.documentElement.dataset.bcTheme = day ? "day" : "night";
        if (day) {
          document.querySelector('meta[name="color-scheme"]').content = "light";
          document.querySelector('meta[name="theme-color"]').content = "#f3f2f7";
        }
        // Only the fresh home route plays the intro. Chapter links, game
        // returns and other routes don't need Nora or the 3D player.
        if (location.pathname !== "/") return;
        var nav = performance.getEntriesByType("navigation")[0];
        var back = history.state && history.state.blackcrownSpatialReturn;
        if (!location.search && !location.hash && !(nav && nav.type === "back_forward") && !(back && back.scrollY > 8)) {
          var index = innerWidth / innerHeight <= 0.66 ? 0 : innerWidth / innerHeight <= 1.1 ? 1 : 2;
          var plates = ${JSON.stringify(noraPosters)};
          var cover = document.createElement("link");
          cover.rel = "preload";
          cover.as = "image";
          cover.href = (day ? plates.day : plates.night)[index];
          cover.fetchPriority = "high";
          document.head.appendChild(cover);
          var player = document.createElement("link");
          player.rel = "modulepreload";
          player.href = ${JSON.stringify(playerURL)};
          document.head.appendChild(player);
        } else if (window.matchMedia("(max-aspect-ratio:55/100)").matches) {
          var poster = document.createElement("link");
          poster.rel = "preload";
          poster.as = "image";
          poster.href = day ? "/assets/daylight-v1/sun-skull-phone.webp" : "/experience/blackcrown-skull/sculpt-v4/flight.webp";
          poster.fetchPriority = "high";
          document.head.appendChild(poster);
        }
      })();
      ` },
    ],
  }],
  define: { "import.meta.env.VITE_APP_COMMIT": JSON.stringify(siteBuild) },
  resolve: {
    alias: [{ find: /^three$/, replacement: threeRuntimeFacade }],
  },
  build: {
    outDir: "dist",
    target: "es2022",
    minify: "terser",
    terserOptions: {
      module: true,
      toplevel: true,
      compress: { passes: 3, pure_getters: true, unsafe_arrows: true, unsafe_math: true },
      mangle: { toplevel: true },
      format: { comments: false },
    },
    rollupOptions: {
      input: { main: fileURLToPath(new URL("./index.html", import.meta.url)), games: fileURLToPath(new URL("./games/index.html", import.meta.url)) },
      output: {
        manualChunks(id) {
          if (id.includes("/three/examples/jsm/")) {
            return "nexus-gltf-loader";
          }
          if (id.includes("/three/src/renderers/") || /\/three\/src\/materials\/(?:Raw)?ShaderMaterial\.js$/.test(id) || id.includes("/three/src/extras/PMREMGenerator.js")) {
            return "nexus-three-renderer";
          }
          if (id.includes("/node_modules/.pnpm/three@") || id.includes("/node_modules/three/")) {
            return "nexus-three";
          }
        },
      },
    },
  }
});
