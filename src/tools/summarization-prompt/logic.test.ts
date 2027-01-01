import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "Summarize the text for {{audience}} in {{length}}.\n\nFocus on: {{focus}}\nOmit: {{omit}}\nReturn: {{format}}\n\nText:\n{{text}}",
  "audience": "engineering managers",
  "length": "five bullet points",
  "focus": "decisions, risks, and next steps",
  "omit": "repetitive background",
  "format": "bullets followed by action items",
  "text": "粘贴待总结文本"
};
const edgeValues = {
  "input": "",
  "audience": "engineering managers",
  "length": "five bullet points",
  "focus": "decisions, risks, and next steps",
  "omit": "repetitive background",
  "format": "bullets followed by action items",
  "text": "粘贴待总结文本"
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

describe("summarization-prompt", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
