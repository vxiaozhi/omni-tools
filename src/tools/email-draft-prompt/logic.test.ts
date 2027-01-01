import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "Draft an email.\n\nRecipient: {{recipient}}\nPurpose: {{purpose}}\nKey points: {{points}}\nTone: {{tone}}\nLength: {{length}}\n\nReturn a subject line, concise body, and clear call to action.",
  "recipient": "project stakeholder",
  "purpose": "share the revised timeline",
  "points": "New completion date\nReason for the change\nNext decision needed",
  "tone": "professional and direct",
  "length": "under 150 words"
};
const edgeValues = {
  "input": "",
  "recipient": "project stakeholder",
  "purpose": "share the revised timeline",
  "points": "New completion date\nReason for the change\nNext decision needed",
  "tone": "professional and direct",
  "length": "under 150 words"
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

describe("email-draft-prompt", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
