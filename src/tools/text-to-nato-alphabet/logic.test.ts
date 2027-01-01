import { describe, expect, it } from "vitest";
import { textToNato } from "./logic";

describe("NATO alphabet converter", () => {
  it("converts letters and preserves punctuation", () => {
    expect(textToNato("Ab-1")).toBe("Alpha Bravo - 1");
  });
});
