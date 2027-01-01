import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "balance": 2500,
  "percent": 2,
  "floor": 25
};
const edgeValues = {
  "balance": "",
  "percent": 2,
  "floor": 25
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

describe("credit-card-minimum-payment", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(false);
  });
});
