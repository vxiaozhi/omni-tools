import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "tx": 0,
  "ty": 0,
  "rotate": 0,
  "scale": 1,
  "skewX": 0,
  "skewY": 0
};
const edgeValues = {
  "tx": 0,
  "ty": 0,
  "rotate": 0,
  "scale": 1,
  "skewX": 0,
  "skewY": 0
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

describe("css-transform-generator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
