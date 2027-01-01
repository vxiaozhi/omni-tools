import { describe, expect, it } from "vitest";
import { escapeHtmlEntities, unescapeHtmlEntities } from "./logic";

describe("html entities", () => {
  it("escapes and unescapes common entities", () => {
    const escaped = escapeHtmlEntities('<title>"AT&T"</title>');
    expect(escaped).toBe("&lt;title&gt;&quot;AT&amp;T&quot;&lt;/title&gt;");
    expect(unescapeHtmlEntities(escaped)).toBe('<title>"AT&T"</title>');
  });
});
