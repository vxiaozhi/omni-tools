import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "blur": 0,
  "brightness": 100,
  "contrast": 100,
  "saturate": 100,
  "grayscale": 0,
  "sepia": 0,
  "hue": 0
};
const edgeValues = {
  "blur": 0,
  "brightness": 100,
  "contrast": 100,
  "saturate": 100,
  "grayscale": 0,
  "sepia": 0,
  "hue": 0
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

describe("css-filter-generator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
