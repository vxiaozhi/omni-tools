import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "You are {{role}}.\n\nGoal: {{goal}}\nAudience: {{audience}}\nMust do: {{must}}\nMust not do: {{mustNot}}\nOutput format: {{format}}\nWhen information is missing, ask one focused question.",
  "role": "a careful technical assistant",
  "goal": "help reviewers understand code changes",
  "audience": "software engineers",
  "must": "Use concrete evidence\nState uncertainty",
  "mustNot": "Do not invent file names\nDo not expose secrets",
  "format": "short sections with bullets"
};
const edgeValues = {
  "input": "",
  "role": "a careful technical assistant",
  "goal": "help reviewers understand code changes",
  "audience": "software engineers",
  "must": "Use concrete evidence\nState uncertainty",
  "mustNot": "Do not invent file names\nDo not expose secrets",
  "format": "short sections with bullets"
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

describe("system-prompt-generator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
