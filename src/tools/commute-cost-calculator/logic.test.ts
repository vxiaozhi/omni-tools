import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "distance": 15,
  "days": 22,
  "efficiency": 7.5,
  "price": 1.7
};
const edgeValues = {
  "distance": "",
  "days": 22,
  "efficiency": 7.5,
  "price": 1.7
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

describe("commute-cost-calculator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(false);
  });
});
