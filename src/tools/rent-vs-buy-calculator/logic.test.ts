import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "rent": 2200,
  "price": 350000,
  "downPct": 20,
  "rate": 5.5,
  "years": 10
};
const edgeValues = {
  "rent": "",
  "price": 350000,
  "downPct": 20,
  "rate": 5.5,
  "years": 10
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

describe("rent-vs-buy-calculator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(false);
  });
});
