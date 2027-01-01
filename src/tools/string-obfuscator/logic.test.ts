import { describe, expect, it } from "vitest";
import { obfuscateString } from "./logic";

describe("string obfuscator", () => {
  it("keeps the configured edges and spaces", () => {
    expect(
      obfuscateString("Lorem ipsum dolor", {
        keepFirst: 2,
        keepLast: 3,
        keepSpace: true
      })
    ).toBe("Lo*** ***** **lor");
  });

  it("allows a custom replacement character", () => {
    expect(obfuscateString("secret", { replacementChar: "•", keepFirst: 1, keepLast: 1 })).toBe("s••••t");
  });
});
