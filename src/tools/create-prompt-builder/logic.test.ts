import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "Context: {{context}}\nRole: {{role}}\nExamples: {{examples}}\nTask: {{task}}\nExpectation: {{expectation}}",
  "context": "Describe the product and audience.",
  "role": "Senior product writer",
  "examples": "Paste one concise good example.",
  "task": "Write a 100-word feature announcement.",
  "expectation": "Clear, accurate, no hype"
};
const edgeValues = {
  "input": "",
  "context": "Describe the product and audience.",
  "role": "Senior product writer",
  "examples": "Paste one concise good example.",
  "task": "Write a 100-word feature announcement.",
  "expectation": "Clear, accurate, no hype"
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

describe("create-prompt-builder", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
