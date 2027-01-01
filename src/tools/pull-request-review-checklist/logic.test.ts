import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "## Review focus\n\n- [ ] {{check1}}\n- [ ] {{check2}}\n- [ ] {{check3}}\n- [ ] Regression risk considered for {{riskArea}}\n- [ ] Verification commands match the changed surface",
  "check1": "Behavior matches the issue",
  "check2": "Tests cover edge cases",
  "check3": "Security and privacy boundaries remain intact",
  "riskArea": "shared UI"
};
const edgeValues = {
  "input": "",
  "check1": "Behavior matches the issue",
  "check2": "Tests cover edge cases",
  "check3": "Security and privacy boundaries remain intact",
  "riskArea": "shared UI"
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

describe("pull-request-review-checklist", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
