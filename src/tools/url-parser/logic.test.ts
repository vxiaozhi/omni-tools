import { describe, expect, it } from "vitest";
import { parseUrl } from "./logic";

describe("URL parser", () => {
  it("parses protocol, credentials and query parameters", () => {
    const result = parseUrl("https://me:pwd@example.com:3000/url-parser?key1=value&key2=value2#hash");
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.hostname).toBe("example.com");
      expect(result.value.port).toBe("3000");
      expect(result.value.params).toEqual([["key1", "value"], ["key2", "value2"]]);
    }
  });

  it("rejects invalid URLs", () => {
    expect(parseUrl("not a url").ok).toBe(false);
  });
});
