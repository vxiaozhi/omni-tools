import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "## Summary\n\n{{summary}}\n\n## Changes\n\n- {{change1}}\n- {{change2}}\n\n## Verification\n\n- [ ] `{{check1}}`\n- [ ] `{{check2}}`\n\n## Risks\n\n{{risks}}",
  "summary": "Describe the outcome.",
  "change1": "Update implementation",
  "change2": "Add tests",
  "check1": "npm test",
  "check2": "npm run build",
  "risks": "Low risk."
};
const edgeValues = {
  "input": "",
  "summary": "Describe the outcome.",
  "change1": "Update implementation",
  "change2": "Add tests",
  "check1": "npm test",
  "check2": "npm run build",
  "risks": "Low risk."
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

describe("pull-request-template", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
