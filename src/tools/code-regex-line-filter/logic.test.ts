import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "const alpha = 1;\nlet beta = 2;\nconst gamma = 3;",
  "term": "^const",
  "mode": "regex",
  "invert": false,
  "caseSensitive": false
};
const edgeValues = {
  "input": "",
  "term": "^const",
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

describe("code-regex-line-filter", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
