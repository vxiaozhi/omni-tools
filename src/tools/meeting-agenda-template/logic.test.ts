import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "## {{title}}\n\n**Goal:** {{goal}}\n**Time:** {{duration}} minutes\n\n1. Context — {{contextMinutes}} min\n2. Discussion — {{discussionMinutes}} min\n3. Decisions — {{decisionMinutes}} min\n4. Actions and owners — {{actionMinutes}} min",
  "title": "Weekly planning",
  "goal": "Align on the week's priorities",
  "duration": 30,
  "contextMinutes": 5,
  "discussionMinutes": 15,
  "decisionMinutes": 5,
  "actionMinutes": 5
};
const edgeValues = {
  "input": "",
  "title": "Weekly planning",
  "goal": "Align on the week's priorities",
  "duration": 30,
  "contextMinutes": 5,
  "discussionMinutes": 15,
  "decisionMinutes": 5,
  "actionMinutes": 5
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

describe("meeting-agenda-template", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
