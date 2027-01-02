import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "principal": 100000,
  "rate": 5,
  "years": 20
};
const edgeValues = {
  "principal": "",
  "rate": 5,
  "years": 20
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

describe("annuity-payment-calculator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(false);
  });
});
