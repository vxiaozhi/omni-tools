import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "attendees": 6,
  "hourlyRate": 45,
  "minutes": 45
};
const edgeValues = {
  "attendees": "",
  "hourlyRate": 45,
  "minutes": 45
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

describe("meeting-cost-calculator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(false);
  });
});
