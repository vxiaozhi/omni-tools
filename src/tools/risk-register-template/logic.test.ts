import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "### Risk\n{{risk}}\n\n- **Probability:** {{probability}}\n- **Impact:** {{impact}}\n- **Owner:** {{owner}}\n- **Mitigation:** {{mitigation}}\n- **Trigger:** {{trigger}}",
  "risk": "The release artifact exceeds the size budget.",
  "probability": "medium",
  "impact": "high",
  "owner": "Release owner",
  "mitigation": "Measure the artifact after the first batch.",
  "trigger": "Tar exceeds 95 MiB."
};
const edgeValues = {
  "input": "",
  "risk": "The release artifact exceeds the size budget.",
  "probability": "medium",
  "impact": "high",
  "owner": "Release owner",
  "mitigation": "Measure the artifact after the first batch.",
  "trigger": "Tar exceeds 95 MiB."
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

describe("risk-register-template", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
