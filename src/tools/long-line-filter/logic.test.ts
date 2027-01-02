import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "short\na medium length line\nan extremely long line of text",
  "min": 0,
  "max": 80
};
const edgeValues = {
  "input": "",
  "min": 0,
  "max": 80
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

describe("long-line-filter", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
