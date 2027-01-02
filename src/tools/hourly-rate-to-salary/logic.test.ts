import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "hourly": 40,
  "hoursPerWeek": 40,
  "weeksPerYear": 52
};
const edgeValues = {
  "hourly": "",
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

describe("hourly-rate-to-salary", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(false);
  });
});
