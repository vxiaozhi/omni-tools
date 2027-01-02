import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "sequenceDiagram\n  participant {{actor1}} as {{label1}}\n  participant {{actor2}} as {{label2}}\n  {{actor1}}->>{{actor2}}: {{message1}}\n  {{actor2}}-->>{{actor1}}: {{message2}}",
  "actor1": "User",
  "label1": "User",
  "actor2": "App",
  "label2": "Application",
  "message1": "Submit request",
  "message2": "Return result"
};
const edgeValues = {
  "input": "",
  "actor1": "User",
  "label1": "User",
  "actor2": "App",
  "label2": "Application",
  "message1": "Submit request",
  "message2": "Return result"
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

describe("mermaid-sequence-template", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
