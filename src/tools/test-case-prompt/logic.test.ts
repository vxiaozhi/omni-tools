import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "Generate unit and browser test cases for {{feature}}.\n\nInputs: {{inputs}}\nRisks: {{risks}}\nTest stack: {{stack}}\n\nCover normal behavior, boundaries, invalid input, and regression risk. Return test names and concrete assertions.",
  "feature": "unit converter",
  "inputs": "value, source unit, target unit",
  "risks": "negative values and very large values",
  "stack": "Vitest and Playwright"
};
const edgeValues = {
  "input": "",
  "feature": "unit converter",
  "inputs": "value, source unit, target unit",
  "risks": "negative values and very large values",
  "stack": "Vitest and Playwright"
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

describe("test-case-prompt", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
