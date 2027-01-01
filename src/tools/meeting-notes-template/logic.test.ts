import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "# {{title}}\n\n**Attendees:** {{attendees}}\n\n## Discussion\n- {{point1}}\n- {{point2}}\n\n## Decisions\n- {{decision}}\n\n## Action items\n- [ ] {{action}} — {{owner}} — {{due}}",
  "title": "Product sync",
  "attendees": "Alex, Sam",
  "point1": "Reviewed milestones",
  "point2": "Confirmed next steps",
  "decision": "Proceed with the selected approach",
  "action": "Share the updated plan",
  "owner": "Alex",
  "due": "2027-01-08"
};
const edgeValues = {
  "input": "",
  "title": "Product sync",
  "attendees": "Alex, Sam",
  "point1": "Reviewed milestones",
  "point2": "Confirmed next steps",
  "decision": "Proceed with the selected approach",
  "action": "Share the updated plan",
  "owner": "Alex",
  "due": "2027-01-08"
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

describe("meeting-notes-template", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
