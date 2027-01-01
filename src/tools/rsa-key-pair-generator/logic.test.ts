import { describe, expect, it } from "vitest";
import { generateRsaKeyPair, validateRsaBits } from "./logic";

describe("RSA key pair generator", () => {
  it("generates PEM key pairs", async () => {
    const pair = await generateRsaKeyPair(512);
    expect(pair.publicKeyPem).toContain("BEGIN PUBLIC KEY");
    expect(pair.privateKeyPem).toContain("BEGIN RSA PRIVATE KEY");
  });

  it("validates bit sizes", () => {
    expect(() => validateRsaBits(250)).toThrow(RangeError);
  });
});
