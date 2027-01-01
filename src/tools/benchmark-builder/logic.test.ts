import { describe, expect, it } from "vitest";
import {
  arrayToMarkdownTable,
  buildBenchmarkResults,
  computeAverage,
  computeVariance
} from "./logic";

describe("benchmark builder", () => {
  it("computes average and population variance", () => {
    expect(computeAverage([5, 10])).toBe(7.5);
    expect(computeVariance([5, 10])).toBe(6.25);
  });

  it("sorts results and formats markdown", () => {
    const results = buildBenchmarkResults(
      [
        { title: "Slow", data: [10, 12] },
        { title: "Fast", data: [5, 6] }
      ],
      "ms"
    );
    expect(results.map((result) => result.title)).toEqual(["Fast", "Slow"]);
    expect(results[1].mean).toContain("+5.5ms");
    expect(arrayToMarkdownTable([{ position: 1, title: "Fast" }], { position: "#" })).toContain("| # | title |");
  });
});
