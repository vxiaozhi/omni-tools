import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "flowchart {{direction}}\n  {{start}}[\"{{startLabel}}\"] --> {{decision}}{\"{{decisionLabel}}\"}\n  {{decision}} -->|Yes| {{yes}}[\"{{yesLabel}}\"]\n  {{decision}} -->|No| {{no}}[\"{{noLabel}}\"]",
  "direction": "TD",
  "start": "A",
  "startLabel": "Start",
  "decision": "B",
  "decisionLabel": "Valid?",
  "yes": "C",
  "yesLabel": "Continue",
  "no": "D",
  "noLabel": "Fix input"
};
const edgeValues = {
  "input": "",
  "direction": "TD",
  "start": "A",
  "startLabel": "Start",
  "decision": "B",
  "decisionLabel": "Valid?",
  "yes": "C",
  "yesLabel": "Continue",
  "no": "D",
  "noLabel": "Fix input"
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

describe("mermaid-flowchart-template", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
