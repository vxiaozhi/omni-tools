import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "date": "1990-01-01",
  "asOf": "2027-01-01"
};
const edgeValues = {
  "date": "invalid-date",
  "asOf": "2027-01-01"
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

describe("exact-age-calculator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(false);
  });
});
