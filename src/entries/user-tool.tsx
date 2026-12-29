import React from "react";
import { createRoot } from "react-dom/client";
import { I18nProvider } from "../framework/i18n";
import { CatalogProvider } from "../framework/store";
import { UserToolPage } from "../framework/user-tool-page";
import "../styles.css";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <I18nProvider>
      <CatalogProvider>
        <UserToolPage />
      </CatalogProvider>
    </I18nProvider>
  </React.StrictMode>
);
