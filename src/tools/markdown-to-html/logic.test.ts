import { describe, expect, it } from "vitest";
import { markdownToHtml } from "./logic";

describe("Markdown to HTML", () => {
  it("renders markdown and strips scripts", () => {
    const result = markdownToHtml("# Hello\n\n<script>alert(1)</script>");
    expect(result).toContain("<h1>Hello</h1>");
    expect(result).not.toContain("<script");
  });
});
