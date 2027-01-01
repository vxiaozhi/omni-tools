import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "def {{name}}({{params}}):\n    \"\"\"{{summary}}\n\n    Args:\n{{args}}\n    Returns:\n        {{returns}}\n    \"\"\"",
  "name": "calculate",
  "params": "value, factor",
  "summary": "Calculate a scaled value.",
  "args": "        value: Input value.\\n        factor: Multiplication factor.",
  "returns": "The scaled value."
};
const edgeValues = {
  "input": "",
  "name": "calculate",
  "params": "value, factor",
  "summary": "Calculate a scaled value.",
  "args": "        value: Input value.\\n        factor: Multiplication factor.",
  "returns": "The scaled value."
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

describe("python-docstring-generator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
