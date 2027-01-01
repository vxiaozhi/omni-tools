import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "weight": 70,
  "height": 175,
  "age": 30,
  "sex": "1",
  "activity": "1.55"
};
const edgeValues = {
  "weight": "",
  "height": 175,
  "age": 30,
  "sex": "1",
  "activity": "1.55"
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

describe("tdee-calculator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(false);
  });
});
