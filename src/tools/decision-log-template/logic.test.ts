import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "## Decision\n{{decision}}\n\n## Context\n{{context}}\n\n## Options considered\n- {{option1}}\n- {{option2}}\n\n## Consequences\n{{consequences}}\n\n## Review date\n{{reviewDate}}",
  "decision": "Use a shared tool runtime",
  "context": "Multiple tools repeat the same form logic.",
  "option1": "Duplicate independent UI",
  "option2": "Share declarative engines",
  "consequences": "Smaller bundles and consistent tests.",
  "reviewDate": "2027-02-01"
};
const edgeValues = {
  "input": "",
  "decision": "Use a shared tool runtime",
  "context": "Multiple tools repeat the same form logic.",
  "option1": "Duplicate independent UI",
  "option2": "Share declarative engines",
  "consequences": "Smaller bundles and consistent tests.",
  "reviewDate": "2027-02-01"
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

describe("decision-log-template", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
