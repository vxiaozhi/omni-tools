import { describe, expect, it } from "vitest";
import type { CatalogTool } from "./types";
import { visibleTools } from "./home";
import { initialVisibleCount, nextVisibleCount } from "./progressive";
import { decodeShareState, encodeShareState } from "./share";
import { executeTemplate } from "./template-tool";

function fixtureTool(index: number): CatalogTool {
  return {
    kind: "system",
    slug: `tool-${index}`,
    path: `/tools/tool-${index}`,
    category: index % 2 ? "data" : "web",
    tags: ["fixture", `group-${index % 10}`],
    icon: "Wrench",
    featured: index < 3,
    starCount: 600 - index,
    i18n: {
      en: { name: `Tool ${index}`, description: `Fixture tool ${index}`, help: "Fixture" },
      zh: { name: `工具 ${index}`, description: `测试工具 ${index}`, help: "说明" }
    }
  };
}

describe("catalog framework", () => {
  it("progressively exposes a 600-tool catalog", () => {
    const tools = Array.from({ length: 600 }, (_, index) => fixtureTool(index));
    const visible = visibleTools({
      tools,
      query: "",
      category: "all",
      favoritesOnly: false,
      favorite: () => false,
      locale: "en"
    });
    expect(visible).toHaveLength(600);
    expect(initialVisibleCount(visible.length)).toBe(24);
    expect(nextVisibleCount(24, visible.length)).toBe(48);
    expect(visible[0].starCount).toBeGreaterThanOrEqual(visible.at(-1)!.starCount);
  });

  it("filters by localized search and category", () => {
    const tools = [fixtureTool(1), fixtureTool(2)];
    expect(
      visibleTools({
        tools,
        query: "测试工具 2",
        category: "all",
        favoritesOnly: false,
        favorite: () => false,
        locale: "zh"
      }).map((tool) => tool.slug)
    ).toEqual(["tool-2"]);
  });

  it("round-trips share state and falls back safely", () => {
    const encoded = encodeShareState({ input: "你好", count: 2 });
    expect(decodeShareState(encoded, { input: "", count: 0 })).toEqual({ input: "你好", count: 2 });
    expect(decodeShareState("not-valid", { input: "fallback", count: 0 })).toEqual({
      input: "fallback",
      count: 0
    });
  });

  it("executes only allowlisted template operations", () => {
    expect(executeTemplate("abc", { operation: "uppercase" })).toBe("ABC");
    expect(executeTemplate("a-b-a", { operation: "replace", find: "a", replace: "x" })).toBe("x-b-x");
    expect(executeTemplate(" middle ", { operation: "trim" })).toBe("middle");
  });
});
