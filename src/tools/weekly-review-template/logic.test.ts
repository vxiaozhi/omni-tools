import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "## Wins\n- {{win}}\n\n## Metrics\n- {{metric}}\n\n## Blockers\n- {{blocker}}\n\n## Next week\n- [ ] {{next}}",
  "win": "Delivered the planned milestone",
  "metric": "85% completion",
  "blocker": "Waiting for feedback",
  "next": "Resolve the top blocker"
};
const edgeValues = {
  "input": "",
  "win": "Delivered the planned milestone",
  "metric": "85% completion",
  "blocker": "Waiting for feedback",
  "next": "Resolve the top blocker"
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

describe("weekly-review-template", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
