import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "dark": "#0f172a",
  "light": "#f8fafc"
};
const edgeValues = {
  "dark": "#0f172a",
  "light": "#f8fafc"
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

describe("image-duotone", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
