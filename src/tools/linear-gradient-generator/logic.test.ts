import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "color1": "#2563eb",
  "color2": "#7c3aed",
  "angle": 135
};
const edgeValues = {
  "color1": "not-a-color",
  "color2": "#7c3aed",
  "angle": 135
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

describe("linear-gradient-generator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
