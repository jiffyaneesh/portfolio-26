import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { TranslationProvider } from "./context/TranslationContext.tsx";
import { applyTheme, loadInitialTheme } from "./lib/themes.ts";
import "./index.css";

// Before first paint, so a saved theme never flashes the default.
applyTheme(loadInitialTheme());

createRoot(document.getElementById("root")!).render(
  <TranslationProvider>
    <App />
  </TranslationProvider>
);
