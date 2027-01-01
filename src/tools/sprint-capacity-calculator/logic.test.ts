import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "people": 6,
  "days": 10,
  "hoursPerDay": 6,
  "focusFactor": 70
};
const edgeValues = {
  "people": "",
  "days": 10,
  "hoursPerDay": 6,
  "focusFactor": 70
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

describe("sprint-capacity-calculator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(false);
  });
});
