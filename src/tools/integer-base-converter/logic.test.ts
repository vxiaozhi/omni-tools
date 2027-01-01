import { describe, expect, it } from "vitest";
import { convertInteger } from "./logic";

describe("integer base converter", () => {
  it("converts between bases", () => {
    expect(convertInteger("255", 10, 16)).toBe("ff");
    expect(convertInteger("1010", 2, 10)).toBe("10");
  });

  it("rejects invalid digits", () => {
    expect(() => convertInteger("2", 2, 10)).toThrow();
  });
});
