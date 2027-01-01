import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "annual": 80000,
  "hoursPerWeek": 40,
  "weeksPerYear": 52
};
const edgeValues = {
  "annual": "",
  "hoursPerWeek": 40,
  "weeksPerYear": 52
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

describe("salary-to-hourly-rate", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(false);
  });
});
