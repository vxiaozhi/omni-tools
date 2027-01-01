import { describe, expect, it } from "vitest";
import { generateTOTP, verifyTOTP } from "./logic";

describe("OTP generator and validator", () => {
  it("matches the RFC 6238 SHA-1 vector", () => {
    const secret = "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ";
    const code = generateTOTP(secret, 59000);
    expect(code).toBe("287082");
    expect(verifyTOTP(secret, code, 59000)).toBe(true);
  });
});
