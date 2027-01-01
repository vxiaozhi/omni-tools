import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "Translate from {{source}} to {{target}}.\n\nAudience: {{audience}}\nTone: {{tone}}\nGlossary: {{glossary}}\n\nPreserve meaning, formatting, code, and product names. Flag ambiguous phrases.\n\nText:\n{{text}}",
  "source": "Chinese",
  "target": "English",
  "audience": "software developers",
  "tone": "concise and natural",
  "glossary": "OmniTools = OmniTools",
  "text": "粘贴待翻译文本"
};
const edgeValues = {
  "input": "",
  "source": "Chinese",
  "target": "English",
  "audience": "software developers",
  "tone": "concise and natural",
  "glossary": "OmniTools = OmniTools",
  "text": "粘贴待翻译文本"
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

describe("translation-prompt", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
