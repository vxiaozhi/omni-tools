import { describe, expect, it } from "vitest";
import { detectMimeType, extensionForMime, isValidBase64 } from "./logic";

describe("base64 file converter", () => {
  it("validates base64 and detects common signatures", () => {
    const png = btoa("\x89PNG\r\n\x1a\n");
    expect(isValidBase64(png)).toBe(true);
    expect(detectMimeType(png)).toBe("image/png");
    expect(extensionForMime("image/png")).toBe("png");
    expect(isValidBase64("not%%%base64")).toBe(false);
  });
});
