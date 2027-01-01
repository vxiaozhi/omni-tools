import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "x": 0,
  "y": 12,
  "blur": 32,
  "spread": -8,
  "color1": "#0f172a",
  "opacity": 0.18,
  "inset": false
};
const edgeValues = {
  "x": 0,
  "y": 12,
  "blur": 32,
  "spread": -8,
  "color1": "not-a-color",
  "opacity": 0.18,
  "inset": false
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

describe("box-shadow-generator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(false);
  });
});
