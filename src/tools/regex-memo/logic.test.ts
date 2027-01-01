import { describe, expect, it } from "vitest";
import { REGEX_MEMO } from "./logic";

describe("regex memo", () => {
  it("contains core regular expression syntax", () => {
    expect(REGEX_MEMO).toContain("\\d");
    expect(REGEX_MEMO).toContain("Positive lookahead");
    expect(REGEX_MEMO).toContain("Backreference");
  });
});
