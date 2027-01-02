import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "tasks": 4,
  "minutesPerTask": 25,
  "breakMinutes": 5
};
const edgeValues = {
  "tasks": "",
  "minutesPerTask": 25,
  "breakMinutes": 5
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

describe("pomodoro-plan-calculator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(false);
  });
});
