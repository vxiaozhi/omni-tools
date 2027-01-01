import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "oldRevenue": 100000,
  "newRevenue": 125000
};
const edgeValues = {
  "oldRevenue": "",
  "newRevenue": 125000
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

describe("revenue-growth-calculator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(false);
  });
});
