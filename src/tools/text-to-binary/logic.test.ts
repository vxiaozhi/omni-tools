import { describe, expect, it } from "vitest";
import { binaryToText, textToBinary } from "./logic";

describe("text to binary", () => {
  it("round-trips ASCII text", () => {
    expect(textToBinary("Hi")).toBe("01001000 01101001");
    expect(binaryToText("01001000 01101001")).toBe("Hi");
  });

  it("rejects incomplete byte sequences", () => {
    expect(() => binaryToText("101")).toThrow();
  });
});
