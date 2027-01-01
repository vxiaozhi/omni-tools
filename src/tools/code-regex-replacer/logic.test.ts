import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "const oldName = oldName + 1;",
  "find": "oldName",
  "replacement": "newName",
  "flags": "g",
  "useRegex": true
};
const edgeValues = {
  "input": "",
  "find": "oldName",
  "replacement": "newName",
  "flags": "g",
  "useRegex": true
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

describe("code-regex-replacer", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
