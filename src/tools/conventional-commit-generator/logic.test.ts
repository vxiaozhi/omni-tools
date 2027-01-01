import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "{{type}}({{scope}}): {{summary}}\n\n{{body}}\n\n{{footer}}",
  "type": "feat",
  "scope": "catalog",
  "summary": "add tool reference",
  "body": "Explain the motivation and behavior.",
  "footer": "Refs: VXIA-15"
};
const edgeValues = {
  "input": "",
  "type": "feat",
  "scope": "catalog",
  "summary": "add tool reference",
  "body": "Explain the motivation and behavior.",
  "footer": "Refs: VXIA-15"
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

describe("conventional-commit-generator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
