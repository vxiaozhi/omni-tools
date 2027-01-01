import { describe, expect, it } from "vitest";
import { xmlToJson } from "./logic";

describe("XML to JSON", () => {
  it("converts an XML element", () => {
    const result = xmlToJson('<a x="1">text</a>');
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value).toContain('"_attributes"');
      expect(result.value).toContain('"x": "1"');
      expect(result.value).toContain('"_text": "text"');
    }
  });
});
