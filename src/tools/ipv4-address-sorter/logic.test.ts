import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "192.168.1.10\n10.0.0.2\n172.16.0.1\n192.168.1.2"
};
const edgeValues = {
  "input": "invalid"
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

describe("ipv4-address-sorter", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(false);
  });
});
