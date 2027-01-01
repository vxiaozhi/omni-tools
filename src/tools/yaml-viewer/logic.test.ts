import { describe, expect, it } from "vitest";
import { formatYaml, isValidYaml } from "./logic";

describe("yaml viewer", () => {
  it("formats and optionally sorts keys", () => {
    const result = formatYaml("b: 2\na:\n  - one", { indentSize: 2, sortKeys: true });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.indexOf("a:")).toBeLessThan(result.value.indexOf("b:"));
    }
  });

  it("detects invalid yaml", () => {
    expect(isValidYaml("a: [1, 2")).toBe(false);
  });
});
