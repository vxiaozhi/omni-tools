import { describe, expect, it } from "vitest";
import { dataUrlPayload, generateQrDataUrl, normalizeColor } from "./logic";

describe("qr code generator", () => {
  it("normalizes colors", () => {
    expect(normalizeColor("#123456")).toBe("#123456");
    expect(normalizeColor("not-a-color")).toBe("#000000ff");
  });

  it("generates a PNG data URL", async () => {
    const dataUrl = await generateQrDataUrl("https://example.com", {
      foreground: "#000000",
      background: "#ffffff",
      level: "medium",
      width: 128
    });
    expect(dataUrl).toMatch(/^data:image\/png;base64,/);
    expect(dataUrlPayload(dataUrl).length).toBeGreaterThan(100);
  });
});
