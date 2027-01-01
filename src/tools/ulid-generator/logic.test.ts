import { describe, expect, it } from "vitest";
import { generateUlids, ULID_PATTERN } from "./logic";

describe("ulid generator", () => {
  it("creates 26-character Crockford base32 ULIDs", () => {
    const values = generateUlids(10);
    expect(values).toHaveLength(10);
    expect(values.every((value) => ULID_PATTERN.test(value))).toBe(true);
  });

  it("validates count bounds", () => {
    expect(() => generateUlids(0)).toThrow(RangeError);
    expect(() => generateUlids(101)).toThrow(RangeError);
  });
});
