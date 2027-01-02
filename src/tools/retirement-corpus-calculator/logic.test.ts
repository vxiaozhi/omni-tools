import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "annualExpense": 48000,
  "withdrawalRate": 4,
  "inflation": 3,
  "years": 20
};
const edgeValues = {
  "annualExpense": "",
  "withdrawalRate": 4,
  "inflation": 3,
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

describe("retirement-corpus-calculator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(false);
  });
});
