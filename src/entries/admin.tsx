import React from "react";
import { createRoot } from "react-dom/client";
import { AdminPage } from "../framework/admin-page";
import { I18nProvider } from "../framework/i18n";
import { CatalogProvider } from "../framework/store";
import "../styles.css";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <I18nProvider>
      <CatalogProvider>
        <AdminPage />
      </CatalogProvider>
    </I18nProvider>
  </React.StrictMode>
);
