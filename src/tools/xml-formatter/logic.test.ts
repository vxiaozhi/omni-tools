import { describe, expect, it } from "vitest";
import { formatXmlInput, isValidXml } from "./logic";

describe("xml formatter", () => {
  it("formats nested xml", () => {
    const result = formatXmlInput("<root><item>value</item></root>");
    expect(result).toEqual({
      ok: true,
      value: "<root>\n  <item>\n    value\n  </item>\n</root>"
    });
  });

  it("detects invalid xml", () => {
    expect(isValidXml("<root><item></root>")).toBe(false);
  });
});
