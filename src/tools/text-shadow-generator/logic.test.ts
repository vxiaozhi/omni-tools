import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "x": 0,
  "y": 2,
  "blur": 4,
  "color1": "#0f172a"
};
const edgeValues = {
  "x": 0,
  "y": 2,
  "blur": 4,
  "color1": "not-a-color"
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

describe("text-shadow-generator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
