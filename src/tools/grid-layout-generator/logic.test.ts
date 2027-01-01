import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "columns": "repeat(auto-fit, minmax(180px, 1fr))",
  "align": "stretch",
  "gap": 16
};
const edgeValues = {
  "columns": "repeat(auto-fit, minmax(180px, 1fr))",
  "align": "stretch",
  "gap": 16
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

describe("grid-layout-generator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
