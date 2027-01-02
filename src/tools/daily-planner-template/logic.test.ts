import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "# {{date}}\n\n## Top outcomes\n1. {{outcome1}}\n2. {{outcome2}}\n3. {{outcome3}}\n\n## Time blocks\n- Morning: {{morning}}\n- Afternoon: {{afternoon}}\n\n## End-of-day check\n- [ ] Record decisions\n- [ ] Capture follow-ups",
  "date": "2027-01-01",
  "outcome1": "Finish the primary task",
  "outcome2": "Review incoming work",
  "outcome3": "Document the outcome",
  "morning": "Deep work",
  "afternoon": "Review and coordination"
};
const edgeValues = {
  "input": "",
  "date": "2027-01-01",
  "outcome1": "Finish the primary task",
  "outcome2": "Review incoming work",
  "outcome3": "Document the outcome",
  "morning": "Deep work",
  "afternoon": "Review and coordination"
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

describe("daily-planner-template", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
