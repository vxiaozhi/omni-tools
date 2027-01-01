import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "Write a product description for {{product}}.\n\nAudience: {{audience}}\nProblem: {{problem}}\nBenefits: {{benefits}}\nKeywords: {{keywords}}\nTone: {{tone}}\n\nAvoid unsupported claims. Include one short call to action.",
  "product": "OmniTools",
  "audience": "privacy-conscious teams",
  "problem": "Sensitive data is copied into online utilities.",
  "benefits": "Runs locally, isolated sandbox, bilingual",
  "keywords": "browser tools, privacy, offline",
  "tone": "clear and factual"
};
const edgeValues = {
  "input": "",
  "product": "OmniTools",
  "audience": "privacy-conscious teams",
  "problem": "Sensitive data is copied into online utilities.",
  "benefits": "Runs locally, isolated sandbox, bilingual",
  "keywords": "browser tools, privacy, offline",
  "tone": "clear and factual"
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

describe("product-description-prompt", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
