import { describe, expect, it } from "vitest";
import { searchMarkdown } from "../_shared/markdownSearch";
import { GIT_MEMO } from "./logic";

describe("git memo", () => {
  it("contains common git workflows", () => {
    expect(GIT_MEMO).toContain("git rebase -i");
    expect(GIT_MEMO).toContain("git reflog");
    expect(GIT_MEMO).toContain("git restore --staged");
  });

  it("searches within the memo while retaining its section heading", () => {
    const result = searchMarkdown(GIT_MEMO, "rebase");
    expect(result).toContain("Rewrite safely");
    expect(result).toContain("git rebase -i");
    expect(result).not.toContain("git blame");
  });
});
