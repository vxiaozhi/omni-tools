import { describe, expect, it } from "vitest";
import { deepEqual, diffJson, formatDifferenceValue } from "./logic";

describe("json diff", () => {
  it("compares deeply nested values", () => {
    expect(deepEqual({ a: [1, { b: true }] }, { a: [1, { b: true }] })).toBe(true);
    expect(deepEqual({ a: 1 }, { a: 2 })).toBe(false);
  });

  it("marks added, removed and changed properties", () => {
    const result = diffJson('{"a":1,"b":2}', '{"a":1,"b":3,"c":4}');
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const children = result.diff.children ?? [];
    expect(children.find((entry) => entry.key === "a")?.status).toBe("unchanged");
    expect(children.find((entry) => entry.key === "b")?.status).toBe("updated");
    expect(children.find((entry) => entry.key === "c")?.status).toBe("added");
  });

  it("reports invalid JSON", () => {
    expect(diffJson("{", "{}").ok).toBe(false);
    expect(formatDifferenceValue(undefined)).toBe("undefined");
  });
});
