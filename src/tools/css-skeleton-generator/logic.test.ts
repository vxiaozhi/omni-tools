import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "color1": "#e2e8f0",
  "color2": "#f8fafc",
  "width": 100,
  "height": 16,
  "radius": 8,
  "duration": 1400
};
const edgeValues = {
  "color1": "not-a-color",
  "color2": "#f8fafc",
  "width": 100,
  "height": 16,
  "radius": 8,
  "duration": 1400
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

describe("css-skeleton-generator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
