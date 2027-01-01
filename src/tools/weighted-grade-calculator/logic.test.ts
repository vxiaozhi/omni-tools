import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "s1": 88,
  "w1": 40,
  "s2": 94,
  "w2": 60
};
const edgeValues = {
  "s1": "",
  "w1": 40,
  "s2": 94,
  "w2": 60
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

describe("weighted-grade-calculator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(false);
  });
});
