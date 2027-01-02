import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "start": "09:00",
  "end": "17:30",
  "breakMinutes": 30,
  "hourlyRate": 30
};
const edgeValues = {
  "start": "invalid-date",
  "end": "17:30",
  "breakMinutes": 30,
  "hourlyRate": 30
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

describe("work-hours-calculator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(false);
  });
});
