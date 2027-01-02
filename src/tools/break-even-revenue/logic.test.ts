import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "fixedCost": 20000,
  "contributionRatio": 40
};
const edgeValues = {
  "fixedCost": "",
  "contributionRatio": 40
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

describe("break-even-revenue", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(false);
  });
});
