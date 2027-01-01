import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "## Problem\n\n{{problem}}\n\n## Proposed solution\n\n{{solution}}\n\n## Acceptance criteria\n\n- {{criterion1}}\n- {{criterion2}}\n- {{criterion3}}",
  "problem": "Users need to compare two values.",
  "solution": "Add a local comparison tool.",
  "criterion1": "Runs without network access",
  "criterion2": "Supports bilingual UI",
  "criterion3": "Includes unit tests"
};
const edgeValues = {
  "input": "",
  "problem": "Users need to compare two values.",
  "solution": "Add a local comparison tool.",
  "criterion1": "Runs without network access",
  "criterion2": "Supports bilingual UI",
  "criterion3": "Includes unit tests"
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

describe("feature-issue-template", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
