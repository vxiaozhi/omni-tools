import { describe, expect, it } from "vitest";
import { generateToken } from "./logic";

describe("token generator", () => {
  it("uses enabled alphabets and a deterministic random source", () => {
    expect(
      generateToken(
        { length: 8, uppercase: true, lowercase: false, numbers: false, symbols: false },
        () => 0
      )
    ).toBe("AAAAAAAA");
    expect(
      generateToken(
        { length: 4, uppercase: false, lowercase: false, numbers: false, symbols: false }
      )
    ).toBe("");
  });

  it("rejects invalid lengths", () => {
    expect(() =>
      generateToken({ length: 0, uppercase: true, lowercase: false, numbers: false, symbols: false })
    ).toThrow(RangeError);
  });
});
