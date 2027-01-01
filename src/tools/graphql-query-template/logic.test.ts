import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "query {{name}} {\n  {{field}}({{arguments}}) {\n    {{selection}}\n  }\n}",
  "name": "GetItems",
  "field": "items",
  "arguments": "limit: 20",
  "selection": "id\\n    name"
};
const edgeValues = {
  "input": "",
  "name": "GetItems",
  "field": "items",
  "arguments": "limit: 20",
  "selection": "id\\n    name"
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

describe("graphql-query-template", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
