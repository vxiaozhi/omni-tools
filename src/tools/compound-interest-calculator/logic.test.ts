import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "principal": 10000,
  "rate": 7,
  "years": 10,
  "compounds": 12
};
const edgeValues = {
  "principal": "",
  "rate": 7,
  "years": 10,
  "compounds": 12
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

describe("compound-interest-calculator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(false);
  });
});
