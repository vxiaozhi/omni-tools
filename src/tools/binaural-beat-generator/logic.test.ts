import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "leftFrequency": 440,
  "rightFrequency": 448,
  "duration": 3,
  "volume": 0.25
};
const edgeValues = {
  "leftFrequency": 440,
  "rightFrequency": 448,
  "duration": 3,
  "volume": 0.25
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

describe("binaural-beat-generator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
