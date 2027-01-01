import { describe, expect, it } from "vitest";
import { generateNumeronym } from "./logic";

describe("numeronym generator", () => {
  it("shortens long words", () => {
    expect(generateNumeronym("internationalization")).toBe("i18n");
    expect(generateNumeronym("cat")).toBe("cat");
    expect(generateNumeronym("word")).toBe("w2d");
  });
});
