import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "/**\n * {{summary}}\n * @param {{{{type}}}} {{name}} - {{description}}\n * @returns {{returnType}} {{returnDescription}}\n */",
  "summary": "Calculate a total",
  "name": "items",
  "type": "string[]",
  "description": "Values to process",
  "returnType": "number",
  "returnDescription": "The calculated total"
};
const edgeValues = {
  "input": "",
  "summary": "Calculate a total",
  "name": "items",
  "type": "string[]",
  "description": "Values to process",
  "returnType": "number",
  "returnDescription": "The calculated total"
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

describe("jsdoc-generator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
