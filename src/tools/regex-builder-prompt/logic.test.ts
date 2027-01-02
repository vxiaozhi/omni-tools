import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "Create a {{flavor}} regular expression that matches {{target}} and rejects {{rejects}}.\n\nExamples to match:\n{{matches}}\nExamples to reject:\n{{rejectsExamples}}\n\nExplain each group and flag, then provide test cases.",
  "flavor": "JavaScript Unicode",
  "target": "semantic version strings",
  "rejects": "incomplete versions",
  "matches": "1.2.3\n2.0.0-beta.1",
  "rejectsExamples": "1.2\nv1.2.3"
};
const edgeValues = {
  "input": "",
  "flavor": "JavaScript Unicode",
  "target": "semantic version strings",
  "rejects": "incomplete versions",
  "matches": "1.2.3\n2.0.0-beta.1",
  "rejectsExamples": "1.2\nv1.2.3"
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

describe("regex-builder-prompt", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
