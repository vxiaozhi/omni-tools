import { describe, expect, it } from "vitest";
import { generateMetaTags } from "./logic";

describe("meta tag generator", () => {
  it("generates Open Graph and Twitter tags", () => {
    const output = generateMetaTags({ title: "OmniTools", description: "Local tools", url: "https://example.com" });
    expect(output).toContain('property="og:title"');
    expect(output).toContain("OmniTools");
    expect(output).toContain('name="twitter:title"');
  });
});
