import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "base": "https://example.com/search?old=1",
  "params": "q=local tools\npage=2\ntag=private"
};
const edgeValues = {
  "base": "invalid",
  "params": "q=local tools\npage=2\ntag=private"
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

describe("url-query-builder", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(false);
  });
});
