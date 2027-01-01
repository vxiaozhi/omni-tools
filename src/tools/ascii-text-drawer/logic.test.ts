import { describe, expect, it } from "vitest";
import { FONT_NAMES, renderAsciiText } from "./logic";

describe("ascii text drawer", () => {
  it("ships offline fonts", () => {
    expect(FONT_NAMES).toContain("Standard");
    expect(FONT_NAMES.length).toBeGreaterThanOrEqual(10);
  });

  it("renders ascii art", async () => {
    const output = await renderAsciiText("Hi", "Standard", 80);
    expect(output).toContain("_");
    expect(output.length).toBeGreaterThan(10);
  });
});
