import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "Create an SEO content outline for the keyword \"{{keyword}}\".\n\nAudience: {{audience}}\nIntent: {{intent}}\nTone: {{tone}}\n\nInclude title options, search intent, H2/H3 outline, FAQs, internal-link ideas, and metadata suggestions. Do not invent statistics.",
  "keyword": "local browser tools",
  "audience": "privacy-conscious professionals",
  "intent": "commercial investigation",
  "tone": "practical and trustworthy"
};
const edgeValues = {
  "input": "",
  "keyword": "local browser tools",
  "audience": "privacy-conscious professionals",
  "intent": "commercial investigation",
  "tone": "practical and trustworthy"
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

describe("seo-outline-prompt", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
