import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "color1": "#1d4ed8",
  "color2": "#dbeafe",
  "paddingY": 4,
  "paddingX": 10,
  "fontSize": 12
};
const edgeValues = {
  "color1": "not-a-color",
  "color2": "#dbeafe",
  "paddingY": 4,
  "paddingX": 10,
  "fontSize": 12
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

describe("css-badge-generator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
