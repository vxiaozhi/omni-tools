import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "## Release {{version}}\n\n- [ ] {{check1}}\n- [ ] {{check2}}\n- [ ] {{check3}}\n- [ ] Rollback target: {{rollback}}\n- [ ] Release notes are reviewed",
  "version": "1.0.0",
  "check1": "Tests pass",
  "check2": "Artifact checksum matches",
  "check3": "Smoke test passes",
  "rollback": "previous immutable release"
};
const edgeValues = {
  "input": "",
  "version": "1.0.0",
  "check1": "Tests pass",
  "check2": "Artifact checksum matches",
  "check3": "Smoke test passes",
  "rollback": "previous immutable release"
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

describe("release-checklist-template", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
