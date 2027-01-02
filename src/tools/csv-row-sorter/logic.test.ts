import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "name,score\nSam,88\nAlex,92\nTaylor,95",
  "column": "score",
  "numeric": true,
  "reverse": false
};
const edgeValues = {
  "input": "\"",
  "column": "score",
  "numeric": true,
  "reverse": false
};

function hasOutput(result: ReturnType<typeof spec.run>) {
  return result.ok && (
    result.text !== undefined ||
    Boolean(result.rows?.length) ||
    Boolean(result.table) ||
    Boolean(result.image) ||
    Boolean(result.notice)
  );
}

describe("csv-row-sorter", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(false);
  });
});
