import { HOST_PROTOCOL_VERSION, HOST_READY_EVENT } from "@omnitools/host-protocol";
import { useEffect, useMemo } from "react";
import { HostContext } from "./context";
import { HomePage } from "./home";
import { I18nProvider } from "./i18n";
import { parseRoute, readHostRuntime } from "./runtime";
import { ToolPage } from "./tool-page";
import { Layout } from "./layout";
import { useI18n } from "./i18n";
import { localizedPath } from "./runtime";

function NotFoundPage() {
  const { t, locale } = useI18n();
  return (
    <Layout>
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <h1 className="text-3xl font-extrabold">{t("notFound")}</h1>
        <a href={localizedPath(null, locale)} className="button-primary mt-6">
          {t("backHome")}
        </a>
      </div>
    </Layout>
  );
}

export function App() {
  const route = useMemo(() => parseRoute(window.location.pathname), []);
  const runtime = useMemo(() => readHostRuntime(), []);
  const visiblePlugin =
    route.kind === "tool"
      ? runtime.catalog.find((plugin) => plugin.pluginId === route.pluginId)
      : undefined;
  const effectiveRoute =
    route.kind === "tool" && !visiblePlugin ? { kind: "not-found" as const, locale: route.locale } : route;

  useEffect(() => {
    document.documentElement.lang = effectiveRoute.locale;
    document.documentElement.dataset.omnitoolsHostProtocol = HOST_PROTOCOL_VERSION;
    window.dispatchEvent(
      new CustomEvent(HOST_READY_EVENT, {
        detail: {
          protocolVersion: HOST_PROTOCOL_VERSION,
          route: effectiveRoute
        }
      })
    );
  }, [effectiveRoute]);

  return (
    <HostContext.Provider value={{ route: effectiveRoute, runtime }}>
      <I18nProvider locale={effectiveRoute.locale}>
        {effectiveRoute.kind === "home" ? (
          <HomePage />
        ) : effectiveRoute.kind === "tool" ? (
          <ToolPage />
        ) : (
          <NotFoundPage />
        )}
      </I18nProvider>
    </HostContext.Provider>
  );
}
