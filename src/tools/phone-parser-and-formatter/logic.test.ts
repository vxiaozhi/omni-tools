import { describe, expect, it } from "vitest";
import { getDefaultCountryCode, getFullCountryName, parsePhone } from "./logic";

describe("phone parser and formatter", () => {
  it("parses a national number with a default country", () => {
    const result = parsePhone("06 12 34 56 78", "FR");
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.details.find((entry) => entry.key === "e164")?.value).toBe("+33612345678");
    expect(result.details.find((entry) => entry.key === "country")?.value).toBe("France");
  });

  it("resolves locale and country names", () => {
    expect(getFullCountryName("DE")).toBe("Germany");
    expect(getDefaultCountryCode("de-DE")).toBe("DE");
    expect(getDefaultCountryCode("invalid")).toBe("FR");
  });
});
