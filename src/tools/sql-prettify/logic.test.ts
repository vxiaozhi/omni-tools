import { describe, expect, it } from "vitest";
import { prettifySql } from "./logic";

describe("sql prettify", () => {
  it("formats a query", () => {
    const result = prettifySql("select a,b from users where id=1", {
      language: "sql",
      keywordCase: "upper",
      indentStyle: "standard"
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value).toContain("SELECT");
      expect(result.value).toContain("FROM");
    }
  });
});
