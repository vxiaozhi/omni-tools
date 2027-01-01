import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "CREATE TABLE {{table}} (\n  id BIGSERIAL PRIMARY KEY,\n  {{columns}}\n);",
  "table": "items",
  "columns": "name TEXT NOT NULL,\n  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()"
};
const edgeValues = {
  "input": "",
  "table": "items",
  "columns": "name TEXT NOT NULL,\n  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()"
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

describe("sql-create-table-template", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
