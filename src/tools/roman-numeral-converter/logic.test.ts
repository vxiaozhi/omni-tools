import { describe, expect, it } from "vitest";
import { convertRoman } from "./logic";

describe("roman numeral converter", () => {
  it("converts in both directions", () => {
    expect(convertRoman("1994")).toBe("MCMXCIV");
    expect(convertRoman("MCMXCIV")).toBe("1994");
  });

  it("rejects invalid values", () => {
    expect(() => convertRoman("IIII")).toThrow();
    expect(() => convertRoman("4000")).toThrow();
  });
});
