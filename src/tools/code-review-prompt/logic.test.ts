import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "Review the following {{language}} change for correctness, security, maintainability, and missing tests.\n\nProject context: {{context}}\nConstraints: {{constraints}}\n\n```{{language}}\n{{code}}\n```\n\nReturn findings ordered by severity with file references and concrete fixes.",
  "language": "TypeScript",
  "context": "Browser-local React plugin",
  "constraints": "No network calls or persistent storage",
  "code": "export function example(value: number) { return value * 2; }"
};
const edgeValues = {
  "input": "",
  "language": "TypeScript",
  "context": "Browser-local React plugin",
  "constraints": "No network calls or persistent storage",
  "code": "export function example(value: number) { return value * 2; }"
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

describe("code-review-prompt", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
