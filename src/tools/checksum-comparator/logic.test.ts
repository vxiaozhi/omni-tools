import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "e3b0c44298fc1c149afbf4c8996fb924",
  "second": "e3b0c44298fc1c149afbf4c8996fb924"
};
const edgeValues = {
  "input": "!",
  "second": "e3b0c44298fc1c149afbf4c8996fb924"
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

describe("checksum-comparator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
