import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "name,team,score\nAlex,core,92\nSam,design,88\nTaylor,core,95",
  "column": "team",
  "term": "core",
  "invert": false
};
const edgeValues = {
  "input": "\"",
  "column": "team",
  "term": "core",
  "invert": false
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

describe("csv-row-filter", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(false);
  });
});
