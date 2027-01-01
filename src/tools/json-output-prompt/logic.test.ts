import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "Return valid JSON only for this task: {{task}}.\n\nUse this shape:\n{{schema}}\n\nRules: {{rules}}",
  "task": "Extract action items from meeting notes.",
  "schema": "{\"items\":[{\"owner\":\"string\",\"action\":\"string\",\"due\":\"string\"}]}",
  "rules": "Do not include Markdown fences or commentary."
};
const edgeValues = {
  "input": "",
  "task": "Extract action items from meeting notes.",
  "schema": "{\"items\":[{\"owner\":\"string\",\"action\":\"string\",\"due\":\"string\"}]}",
  "rules": "Do not include Markdown fences or commentary."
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

describe("json-output-prompt", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
