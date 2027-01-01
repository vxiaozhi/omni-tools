import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "c1": 3,
  "g1": 4,
  "c2": 4,
  "g2": 3.7,
  "c3": 3,
  "g3": 3.3,
  "c4": 2,
  "g4": 4
};
const edgeValues = {
  "c1": "",
  "g1": 4,
  "c2": 4,
  "g2": 3.7,
  "c3": 3,
  "g3": 3.3,
  "c4": 2,
  "g4": 4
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

describe("gpa-calculator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(false);
  });
});
