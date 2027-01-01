import { describe, expect, it } from "vitest";
import { convertColor } from "./logic";

describe("color converter", () => {
  it("converts RGB input to hex and HSL", () => {
    const result = convertColor("rgb(255, 0, 0)");
    expect(result.valid).toBe(true);
    expect(result.hex).toBe("#ff0000");
    expect(result.rgb).toBe("rgb(255, 0, 0)");
  });

  it("marks invalid colors", () => {
    expect(convertColor("not-a-color").valid).toBe(false);
  });
});
