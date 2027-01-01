import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "### Severity\n{{severity}}\n\n### Impact\n{{impact}}\n\n### Reproduction\n1. {{step1}}\n2. {{step2}}\n\n### Suspected area\n{{area}}\n\n### Next action\n{{action}}",
  "severity": "Medium",
  "impact": "Affected users see an incorrect result.",
  "step1": "Open the tool",
  "step2": "Enter the failing input",
  "area": "input validation",
  "action": "Add a focused regression test"
};
const edgeValues = {
  "input": "",
  "severity": "Medium",
  "impact": "Affected users see an incorrect result.",
  "step1": "Open the tool",
  "step2": "Enter the failing input",
  "area": "input validation",
  "action": "Add a focused regression test"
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

describe("bug-triage-template", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
