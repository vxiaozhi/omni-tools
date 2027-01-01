import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "entry": 100,
  "leverage": 5,
  "maintenance": 0.5
};
const edgeValues = {
  "entry": "",
  "leverage": 5,
  "maintenance": 0.5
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

describe("margin-liquidation-calculator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(false);
  });
});
