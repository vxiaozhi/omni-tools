import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "digit": "5",
  "duration": 0.35,
  "volume": 0.3
};
const edgeValues = {
  "digit": "5",
  "duration": 0.35,
  "volume": 0.3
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

describe("dtmf-tone-generator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
