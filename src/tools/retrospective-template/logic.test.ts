import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "## What went well\n- {{well1}}\n- {{well2}}\n\n## What should improve\n- {{improve1}}\n- {{improve2}}\n\n## Action items\n- [ ] {{action1}} — {{owner1}}\n- [ ] {{action2}} — {{owner2}}",
  "well1": "Clear requirements",
  "well2": "Fast feedback",
  "improve1": "Earlier risk checks",
  "improve2": "Smaller review batches",
  "action1": "Add a review checklist",
  "owner1": "Team",
  "action2": "Confirm acceptance criteria",
  "owner2": "Product"
};
const edgeValues = {
  "input": "",
  "well1": "Clear requirements",
  "well2": "Fast feedback",
  "improve1": "Earlier risk checks",
  "improve2": "Smaller review batches",
  "action1": "Add a review checklist",
  "owner1": "Team",
  "action2": "Confirm acceptance criteria",
  "owner2": "Product"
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

describe("retrospective-template", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
