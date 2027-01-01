import { describe, expect, it } from "vitest";
import { computeHmac } from "./logic";

describe("hmac generator", () => {
  it("matches the HMAC-SHA256 reference vector", () => {
    expect(
      computeHmac("The quick brown fox jumps over the lazy dog", "key", "SHA256", "Hex")
    ).toBe("f7bc83f430538424b13298e6aa6fb143ef4d59a14946175997479dbc2d1a3cd8");
  });

  it("formats base64url output", () => {
    expect(computeHmac("hello", "secret", "SHA1", "Base64url")).not.toMatch(/[+/=]/);
  });
});
