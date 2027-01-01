import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "length": 4.5,
  "width": 3.6,
  "height": 2.8
};
const edgeValues = {
  "length": "",
  "width": 3.6,
  "height": 2.8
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

describe("room-area-calculator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(false);
  });
});
