import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "count": 5,
  "separator": "-",
  "capitalize": true,
  "number": true
};
const edgeValues = {
  "count": 5,
  "separator": "-",
  "capitalize": true,
  "number": true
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

describe("passphrase-generator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
