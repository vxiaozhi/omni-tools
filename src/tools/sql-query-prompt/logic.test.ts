import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "Write a {{dialect}} query.\n\nSchema:\n{{schema}}\n\nGoal: {{goal}}\nConstraints: {{constraints}}\n\nExplain assumptions and include an index recommendation when useful.",
  "dialect": "PostgreSQL",
  "schema": "users(id, email, created_at)\norders(id, user_id, total_cents, created_at)",
  "goal": "Find users with no orders in the last 30 days.",
  "constraints": "Read-only query; avoid SELECT *"
};
const edgeValues = {
  "input": "",
  "dialect": "PostgreSQL",
  "schema": "users(id, email, created_at)\norders(id, user_id, total_cents, created_at)",
  "goal": "Find users with no orders in the last 30 days.",
  "constraints": "Read-only query; avoid SELECT *"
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

describe("sql-query-prompt", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
