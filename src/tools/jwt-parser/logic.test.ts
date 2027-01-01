import { describe, expect, it } from "vitest";
import { decodeJwt } from "./logic";

describe("JWT parser", () => {
  it("decodes header and payload without verifying a signature", () => {
    const token =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";
    const result = decodeJwt(token);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value).toContain('"alg": "HS256"');
      expect(result.value).toContain('"sub": "1234567890"');
    }
  });
});
