import { describe, expect, it } from "vitest";
import { base64ToArrayBuffer, verifyPdfBase64 } from "./logic";

describe("PDF signature checker", () => {
  it("decodes base64 into an ArrayBuffer", () => {
    expect(new TextDecoder().decode(base64ToArrayBuffer(btoa("hello")))).toBe("hello");
  });

  it("rejects an unsigned or invalid PDF", () => {
    expect(verifyPdfBase64(btoa("not a pdf")).ok).toBe(false);
  });
});
