import { describe, expect, it } from "vitest";
import { getCharsetLength, getPasswordCrackTimeEstimation } from "./logic";

describe("password strength analyser", () => {
  it("counts character sets", () => {
    expect(getCharsetLength("abc")).toBe(26);
    expect(getCharsetLength("Abc123!")).toBe(94);
  });

  it("returns zero entropy for empty input", () => {
    expect(getPasswordCrackTimeEstimation("").entropy).toBe(0);
  });
});
