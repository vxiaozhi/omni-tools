import { describe, expect, it } from "vitest";
import { searchMarkdown } from "../_shared/markdownSearch";
import { REGEX_MEMO } from "./logic";

describe("regex memo", () => {
  it("contains core regular expression syntax", () => {
    expect(REGEX_MEMO).toContain("\\d");
    expect(REGEX_MEMO).toContain("Positive lookahead");
    expect(REGEX_MEMO).toContain("Backreference");
  });

  it("searches within the memo", () => {
    const result = searchMarkdown(REGEX_MEMO, "lookahead");
    expect(result).toContain("Positive lookahead");
    expect(result).not.toContain("Quantifiers");
  });
});
