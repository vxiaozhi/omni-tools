import { describe, expect, it } from "vitest";
import { textToUnicode, unicodeToText } from "./logic";

describe("text to unicode", () => {
  it("round-trips unicode text", () => {
    const encoded = textToUnicode("A你😀");
    expect(encoded).toBe("&#65;&#20320;&#128512;");
    expect(unicodeToText(encoded)).toBe("A你😀");
  });
});
