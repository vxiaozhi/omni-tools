import type { CatalogPlugin, Locale } from "@omnitools/host-protocol";

export type Route =
  | { kind: "home"; locale: Locale; canonicalPath: "/" | "/zh/" }
  | {
      kind: "tool";
      locale: Locale;
      pluginId: string;
      canonicalPath: string;
    }
  | { kind: "not-found"; locale: Locale };

export interface InjectedRuntimeConfig {
  version: string;
  catalog: CatalogPlugin[];
  extension?: Record<string, unknown>;
}

export interface HostRuntime {
  catalog: CatalogPlugin[];
  extension: Record<string, unknown>;
  source: "build" | "injected";
}
