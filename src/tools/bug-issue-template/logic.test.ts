import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "## Expected\n\n{{expected}}\n\n## Actual\n\n{{actual}}\n\n## Steps\n\n1. {{step1}}\n2. {{step2}}\n3. {{step3}}\n\n## Environment\n\n{{environment}}",
  "expected": "The operation completes successfully.",
  "actual": "The operation returns an error.",
  "step1": "Open the tool",
  "step2": "Enter valid input",
  "step3": "Submit the form",
  "environment": "Browser: Chrome 130"
};
const edgeValues = {
  "input": "",
  "expected": "The operation completes successfully.",
  "actual": "The operation returns an error.",
  "step1": "Open the tool",
  "step2": "Enter valid input",
  "step3": "Submit the form",
  "environment": "Browser: Chrome 130"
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

describe("bug-issue-template", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
