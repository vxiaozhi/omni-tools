import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "x1": 0,
  "y1": 0,
  "x2": 3,
  "y2": 4
};
const edgeValues = {
  "x1": "",
  "y1": 0,
  "x2": 3,
  "y2": 4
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

describe("two-point-distance", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(false);
  });
});
