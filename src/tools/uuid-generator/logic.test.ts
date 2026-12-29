import { describe, expect, it } from "vitest";
import { generateUuids, UUID_V4_PATTERN } from "./logic";

describe("uuid generator", () => {
  it("creates unique v4 UUIDs", () => {
    const values = generateUuids(20);
    expect(new Set(values)).toHaveLength(20);
    expect(values.every((value) => UUID_V4_PATTERN.test(value))).toBe(true);
  });

  it("validates count bounds", () => {
    expect(() => generateUuids(0)).toThrow(RangeError);
    expect(() => generateUuids(101)).toThrow(RangeError);
  });
});
