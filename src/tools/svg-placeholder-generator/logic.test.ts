import { describe, expect, it } from "vitest";
import { escapeXml, generateSvgPlaceholder, svgToDataUrl } from "./logic";

describe("svg placeholder generator", () => {
  it("escapes custom text", () => {
    expect(escapeXml('<a href="x">&')).toBe("&lt;a href=&quot;x&quot;&gt;&amp;");
    const svg = generateSvgPlaceholder({
      width: 320,
      height: 180,
      fontSize: 24,
      background: "#ccc",
      foreground: "#333",
      useExactSize: true,
      customText: "A < B"
    });
    expect(svg).toContain("A &lt; B");
    expect(svg).toContain('width="320" height="180"');
  });

  it("creates a base64 data URL", () => {
    expect(svgToDataUrl("<svg></svg>")).toMatch(/^data:image\/svg\+xml;base64,/);
  });
});
