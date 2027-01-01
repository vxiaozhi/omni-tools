import { describe, expect, it } from "vitest";
import { parseUserAgent } from "./logic";

describe("user agent parser", () => {
  it("parses a desktop browser user agent", () => {
    const result = parseUserAgent(
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36"
    );
    expect(result.browser.name).toBe("Chrome");
    expect(result.os.name).toBe("Mac OS");
  });

  it("returns empty sections for blank input", () => {
    expect(parseUserAgent("   ").browser).toEqual({});
  });
});
