import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "As a {{role}}, I want {{capability}}, so that {{benefit}}.\n\n### Acceptance criteria\n- Given {{given}}, when {{when}}, then {{then}}.\n- Given an invalid input, the tool shows a clear local error.",
  "role": "browser user",
  "capability": "convert values privately",
  "benefit": "my data stays local",
  "given": "the tool is open",
  "when": "I enter a valid value",
  "then": "the result appears immediately"
};
const edgeValues = {
  "input": "",
  "role": "browser user",
  "capability": "convert values privately",
  "benefit": "my data stays local",
  "given": "the tool is open",
  "when": "I enter a valid value",
  "then": "the result appears immediately"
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

describe("user-story-template", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
