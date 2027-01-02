import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "## {{version}} - {{date}}\n\n### Added\n\n- {{added}}\n\n### Changed\n\n- {{changed}}\n\n### Fixed\n\n- {{fixed}}",
  "version": "1.1.0",
  "date": "2027-01-01",
  "added": "New browser-local utilities.",
  "changed": "Improved keyboard navigation.",
  "fixed": "Corrected edge-case validation."
};
const edgeValues = {
  "input": "",
  "version": "1.1.0",
  "date": "2027-01-01",
  "added": "New browser-local utilities.",
  "changed": "Improved keyboard navigation.",
  "fixed": "Corrected edge-case validation."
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

describe("changelog-entry-template", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
