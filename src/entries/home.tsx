import React from "react";
import { createRoot } from "react-dom/client";
import manifest from "virtual:tools-manifest";
import { HomePage } from "../framework/home";
import { I18nProvider } from "../framework/i18n";
import { CatalogProvider } from "../framework/store";
import "../styles.css";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <I18nProvider>
      <CatalogProvider fallbackTools={manifest}>
        <HomePage />
      </CatalogProvider>
    </I18nProvider>
  </React.StrictMode>
);
