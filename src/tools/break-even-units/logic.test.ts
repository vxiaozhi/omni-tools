import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "fixedCost": 20000,
  "price": 25,
  "variableCost": 10
};
const edgeValues = {
  "fixedCost": "",
  "price": 25,
  "variableCost": 10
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

describe("break-even-units", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(false);
  });
});
