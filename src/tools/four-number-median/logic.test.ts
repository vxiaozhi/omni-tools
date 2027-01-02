import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "a": 10,
  "b": 40,
  "c": 20,
  "d": 30
};
const edgeValues = {
  "a": "",
  "b": 40,
  "c": 20,
  "d": 30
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

describe("four-number-median", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(false);
  });
});
