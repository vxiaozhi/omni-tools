import { describe, expect, it } from "vitest";
import { GIT_MEMO } from "./logic";

describe("git memo", () => {
  it("contains common git workflows", () => {
    expect(GIT_MEMO).toContain("git rebase -i");
    expect(GIT_MEMO).toContain("git reflog");
    expect(GIT_MEMO).toContain("git restore --staged");
  });
});
