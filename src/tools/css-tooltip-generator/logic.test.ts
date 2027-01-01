import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "tooltip": "Copy",
  "color1": "#0f172a",
  "textColor": "#ffffff",
  "padding": 8,
  "radius": 8
};
const edgeValues = {
  "tooltip": "Copy",
  "color1": "not-a-color",
  "textColor": "#ffffff",
  "padding": 8,
  "radius": 8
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

describe("css-tooltip-generator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
