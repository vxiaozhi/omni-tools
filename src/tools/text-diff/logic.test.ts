import { describe, expect, it } from "vitest";
import { diffLines, diffStats, formatTextDiff } from "./logic";

describe("text diff", () => {
  it("computes a line-level LCS diff", () => {
    const lines = diffLines("one\ntwo\nthree", "one\nTWO\nthree\nfour");
    expect(lines).toEqual([
      { type: "same", value: "one" },
      { type: "removed", value: "two" },
      { type: "added", value: "TWO" },
      { type: "same", value: "three" },
      { type: "added", value: "four" }
    ]);
    expect(diffStats(lines)).toEqual({ added: 2, removed: 1, unchanged: 2 });
    expect(formatTextDiff(lines)).toContain("- two\n+ TWO");
  });
});
