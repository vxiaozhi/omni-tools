import { describe, expect, it } from "vitest";
import { formatHtmlSource, normalizeEditorHtml } from "./logic";

describe("html wysiwyg editor", () => {
  it("keeps an empty editable document valid", () => {
    expect(normalizeEditorHtml("  ")).toBe("<p></p>");
    expect(normalizeEditorHtml("<p>Hello</p>")).toBe("<p>Hello</p>");
  });

  it("formats an html fragment", async () => {
    await expect(formatHtmlSource("<div><p>Hello</p></div>")).resolves.toContain("<p>Hello</p>");
  });
});
