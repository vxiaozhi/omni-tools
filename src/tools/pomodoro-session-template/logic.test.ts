import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "Focus on {{task}} for {{focus}} minutes.\n\nDone when:\n- {{done1}}\n- {{done2}}\n\nBreak for {{break}} minutes and record the next step.",
  "task": "finish the tool specification",
  "focus": 25,
  "break": 5,
  "done1": "implementation is complete",
  "done2": "tests pass"
};
const edgeValues = {
  "input": "",
  "task": "finish the tool specification",
  "focus": 25,
  "break": 5,
  "done1": "implementation is complete",
  "done2": "tests pass"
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

describe("pomodoro-session-template", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
