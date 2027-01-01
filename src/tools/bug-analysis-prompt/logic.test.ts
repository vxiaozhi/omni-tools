import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "Analyze this bug and propose the smallest verified fix.\n\nExpected: {{expected}}\nActual: {{actual}}\nSteps: {{steps}}\nEnvironment: {{environment}}\n\nIdentify likely causes, missing evidence, and the exact test to add.",
  "expected": "The form saves valid input.",
  "actual": "The form displays an error.",
  "steps": "1. Open the form\n2. Enter valid data\n3. Submit",
  "environment": "Chrome 130 on Linux"
};
const edgeValues = {
  "input": "",
  "expected": "The form saves valid input.",
  "actual": "The form displays an error.",
  "steps": "1. Open the form\n2. Enter valid data\n3. Submit",
  "environment": "Chrome 130 on Linux"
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

describe("bug-analysis-prompt", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
