import React from "react";
import { createRoot } from "react-dom/client";
import { startMetrics } from "@blackcrown/core";
import "@blackcrown/assets";
import "@blackcrown/ui";
import "./app.css";
import "./app-interaction-lock.css";
import { App } from "./routes/App";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

const stopMetrics = startMetrics("game");
if (import.meta.hot) import.meta.hot.dispose(stopMetrics);
