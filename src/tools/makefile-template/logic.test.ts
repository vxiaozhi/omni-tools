import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": ".PHONY: check build\n\ncheck:\n\t{{check}}\n\nbuild:\n\t{{build}}",
  "check": "npm test",
  "build": "npm run build"
};
const edgeValues = {
  "input": "",
  "check": "npm test",
  "build": "npm run build"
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

describe("makefile-template", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
