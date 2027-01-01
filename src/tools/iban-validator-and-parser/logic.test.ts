import { describe, expect, it } from "vitest";
import { inspectIban, normalizeIban } from "./logic";

describe("iban validator and parser", () => {
  it("validates and extracts a valid IBAN", () => {
    expect(normalizeIban("de89 3704 0044 0532 0130 00")).toBe("DE89370400440532013000");
    expect(inspectIban("DE89 3704 0044 0532 0130 00")).toMatchObject({
      valid: true,
      errors: [],
      countryCode: "DE",
      bban: "370400440532013000"
    });
  });

  it("reports invalid checksums", () => {
    const result = inspectIban("DE00 3704 0044 0532 0130 00");
    expect(result?.valid).toBe(false);
    expect(result?.errors.length).toBeGreaterThan(0);
  });
});
