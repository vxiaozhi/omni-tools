import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "# {{project}}\n\n{{description}}\n\n## Features\n\n- {{feature1}}\n- {{feature2}}\n\n## Installation\n\n```bash\n{{install}}\n```\n\n## License\n\n{{license}}",
  "project": "my-project",
  "description": "A concise project description.",
  "feature1": "Fast",
  "feature2": "Portable",
  "install": "npm install my-project",
  "license": "MIT"
};
const edgeValues = {
  "input": "",
  "project": "my-project",
  "description": "A concise project description.",
  "feature1": "Fast",
  "feature2": "Portable",
  "install": "npm install my-project",
  "license": "MIT"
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

describe("readme-generator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
