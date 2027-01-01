import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "apple\nbanana\napricot\nblueberry",
  "term": "^a",
  "mode": "regex",
  "invert": false,
  "caseSensitive": false
};
const edgeValues = {
  "input": "",
  "term": "^a",
  "mode": "regex",
  "invert": false,
  "caseSensitive": false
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

describe("text-line-filter", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
