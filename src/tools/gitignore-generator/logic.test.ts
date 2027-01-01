import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "# Dependencies\nnode_modules/\n__pycache__/\n\n# Build output\ndist/\nbuild/\ncoverage/\n\n# Local configuration\n.env\n.env.local\n*.local\n\n# Editors\n.idea/\n.vscode/\n*.swp"
};
const edgeValues = {
  "input": ""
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

describe("gitignore-generator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
