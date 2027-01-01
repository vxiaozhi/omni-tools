import { describe, expect, it } from "vitest";
import { decryptText, encryptText } from "./logic";

describe("encryption", () => {
  it("round-trips AES and RC4 text", () => {
    for (const algorithm of ["AES", "RC4"] as const) {
      const encrypted = encryptText("hello world", "secret", algorithm);
      expect(encrypted.ok).toBe(true);
      if (encrypted.ok) expect(decryptText(encrypted.value, "secret", algorithm)).toEqual({ ok: true, value: "hello world" });
    }
  });

  it("requires a secret key", () => {
    expect(encryptText("hello", "", "AES").ok).toBe(false);
  });
});
