import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "FROM {{base}}\nWORKDIR /app\nCOPY . .\nRUN {{install}}\nEXPOSE {{port}}\nCMD {{start}}",
  "base": "node:22-alpine",
  "install": "npm ci",
  "port": 3000,
  "start": "[\"npm\",\"start\"]"
};
const edgeValues = {
  "input": "",
  "base": "node:22-alpine",
  "install": "npm ci",
  "port": 3000,
  "start": "[\"npm\",\"start\"]"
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

describe("dockerfile-generator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
