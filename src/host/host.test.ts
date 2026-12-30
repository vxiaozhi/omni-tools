import { SHARE_STATE_SCHEMA_VERSION, type CatalogPlugin } from "@omnitools/host-protocol";
import { describe, expect, it } from "vitest";
import { initialVisibleCount, nextVisibleCount } from "./progressive";
import {
  decodeShareState,
  encodeShareState,
  orderedPlugins,
  parseRoute
} from "./runtime";

function fixturePlugin(index: number): CatalogPlugin {
  return {
    pluginId: `fixture-${index}`,
    version: "1.0.0",
    category: index % 2 ? "data" : "web",
    tags: ["fixture", `group-${index % 10}`],
    icon: "Wrench",
    featured: index < 3,
    sortOrder: 600 - index,
    capabilities: ["clipboard.write"],
    i18n: {
      en: {
        name: `Tool ${index}`,
        description: `Fixture tool ${index}`,
        help: "Fixture"
      },
      zh: {
        name: `工具 ${index}`,
        description: `测试工具 ${index}`,
        help: "说明"
      }
    }
  };
}

describe("static host runtime", () => {
  it("parses localized static routes", () => {
    expect(parseRoute("/")).toMatchObject({ kind: "home", locale: "en" });
    expect(parseRoute("/zh/")).toMatchObject({ kind: "home", locale: "zh" });
    expect(parseRoute("/tools/json-viewer")).toMatchObject({
      kind: "tool",
      locale: "en",
      pluginId: "json-viewer"
    });
    expect(parseRoute("/zh/tools/json-viewer")).toMatchObject({
      kind: "tool",
      locale: "zh",
      pluginId: "json-viewer",
      canonicalPath: "/zh/tools/json-viewer"
    });
    expect(parseRoute("/u/tools/not-backend-aware")).toEqual({
      kind: "not-found",
      locale: "en"
    });
  });

  it("progressively exposes a 600-plugin catalog", () => {
    const plugins = Array.from({ length: 600 }, (_, index) => fixturePlugin(index));
    const visible = orderedPlugins(plugins, "en");
    expect(visible).toHaveLength(600);
    expect(initialVisibleCount(visible.length)).toBe(24);
    expect(nextVisibleCount(24, visible.length)).toBe(48);
    const nonFeatured = visible.filter((plugin) => !plugin.featured);
    expect(nonFeatured[0].sortOrder).toBeLessThanOrEqual(nonFeatured.at(-1)!.sortOrder);
  });

  it("filters by localized copy, tags and category", () => {
    const plugins = [fixturePlugin(1), fixturePlugin(2)];
    expect(
      orderedPlugins(plugins, "zh", "测试工具 2").map((plugin) => plugin.pluginId)
    ).toEqual(["fixture-2"]);
    expect(
      orderedPlugins(plugins, "en", "", "web").map((plugin) => plugin.pluginId)
    ).toEqual(["fixture-2"]);
  });

  it("round-trips explicit share state and rejects mismatched plugins", () => {
    const encoded = encodeShareState({
      schemaVersion: SHARE_STATE_SCHEMA_VERSION,
      pluginId: "json-viewer",
      payload: { input: "你好", mode: "format" }
    });
    expect(decodeShareState(encoded, "json-viewer")).toEqual({
      input: "你好",
      mode: "format"
    });
    expect(decodeShareState(encoded, "hash-text")).toEqual({});
    expect(decodeShareState("not-valid", "json-viewer")).toEqual({});
  });
});
