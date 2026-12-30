import {
  isPluginId,
  isRecord,
  SHARE_STATE_SCHEMA_VERSION,
  type CatalogPlugin,
  type ShareStateEnvelope
} from "@omnitools/host-protocol";
import buildCatalog from "virtual:plugin-catalog";
import type { HostRuntime, InjectedRuntimeConfig, Route } from "./types";

export const MAX_SHARE_STATE_BYTES = 32 * 1024;

export function parseRoute(pathname: string): Route {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  if (normalized === "/" || normalized === "/zh") {
    const locale = normalized === "/zh" ? "zh" : "en";
    return { kind: "home", locale, canonicalPath: locale === "zh" ? "/zh/" : "/" };
  }
  const match = normalized.match(/^(?:\/(zh))?\/tools\/([^/]+)$/);
  if (match) {
    if (!isPluginId(match[2])) return { kind: "not-found", locale: match[1] ? "zh" : "en" };
    const locale = match[1] ? "zh" : "en";
    return {
      kind: "tool",
      locale,
      pluginId: match[2],
      canonicalPath: `${locale === "zh" ? "/zh" : ""}/tools/${match[2]}`
    };
  }
  return { kind: "not-found", locale: normalized.startsWith("/zh") ? "zh" : "en" };
}

export function localizedPath(
  pluginId: string | null,
  locale: "en" | "zh"
): string {
  if (!pluginId) return locale === "zh" ? "/zh/" : "/";
  return `${locale === "zh" ? "/zh" : ""}/tools/${pluginId}`;
}

export function orderedPlugins(
  plugins: CatalogPlugin[],
  locale: "en" | "zh",
  query = "",
  category = "all"
): CatalogPlugin[] {
  const needle = query.trim().toLowerCase();
  return plugins
    .filter((plugin) => category === "all" || plugin.category === category)
    .filter((plugin) => {
      if (!needle) return true;
      const copy = plugin.i18n[locale] ?? plugin.i18n.en;
      return [
        plugin.pluginId,
        plugin.category,
        ...plugin.tags,
        copy.name,
        copy.description,
        copy.help
      ]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    })
    .sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      if (a.sortOrder !== b.sortOrder) return a.sortOrder - b.sortOrder;
      return a.i18n[locale].name.localeCompare(b.i18n[locale].name);
    });
}

function validCatalog(value: unknown): value is CatalogPlugin[] {
  if (!Array.isArray(value)) return false;
  return value.every(
    (item) =>
      isRecord(item) &&
      isPluginId(item.pluginId) &&
      typeof item.category === "string" &&
      Array.isArray(item.tags) &&
      isRecord(item.i18n) &&
      isRecord(item.i18n.en) &&
      isRecord(item.i18n.zh) &&
      typeof item.i18n.en.name === "string" &&
      typeof item.i18n.zh.name === "string"
  );
}

export function readHostRuntime(documentRoot: Document = document): HostRuntime {
  const script = documentRoot.getElementById("omnitools-runtime-config");
  if (script?.textContent) {
    try {
      const parsed = JSON.parse(script.textContent) as Partial<InjectedRuntimeConfig>;
      if (validCatalog(parsed.catalog)) {
        return {
          catalog: parsed.catalog,
          extension: isRecord(parsed.extension) ? parsed.extension : {},
          source: "injected"
        };
      }
    } catch {
      // Invalid injected configuration falls back to the immutable build catalog.
    }
  }
  return {
    catalog: buildCatalog,
    extension: {},
    source: "build"
  };
}

export function encodeShareState(envelope: ShareStateEnvelope): string {
  if (envelope.schemaVersion !== SHARE_STATE_SCHEMA_VERSION) {
    throw new Error("Unsupported share state schema");
  }
  const bytes = new TextEncoder().encode(JSON.stringify(envelope));
  if (bytes.byteLength > MAX_SHARE_STATE_BYTES) {
    throw new Error("Share state is too large");
  }
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

export function decodeShareState(
  raw: string | null,
  pluginId: string
): Record<string, unknown> {
  if (!raw || raw.length > Math.ceil((MAX_SHARE_STATE_BYTES * 4) / 3) + 8) return {};
  try {
    const normalized = raw.replaceAll("-", "+").replaceAll("_", "/");
    const binary = atob(normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "="));
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    if (bytes.byteLength > MAX_SHARE_STATE_BYTES) return {};
    const value = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes)) as unknown;
    if (
      !isRecord(value) ||
      value.schemaVersion !== SHARE_STATE_SCHEMA_VERSION ||
      value.pluginId !== pluginId ||
      !isRecord(value.payload)
    ) {
      return {};
    }
    return value.payload;
  } catch {
    return {};
  }
}

export function readInitialShareState(pluginId: string): Record<string, unknown> {
  const params = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  return decodeShareState(params.get("state"), pluginId);
}

export function canonicalUrl(path: string): string {
  return `${window.location.origin}${path}`;
}
