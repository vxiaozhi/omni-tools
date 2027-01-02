import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "Contact dev@example.com, visit https://example.com and mention @local_tools.",
  "type": "mention",
  "unique": false,
  "separator": "\n"
};
const edgeValues = {
  "input": "",
  "type": "mention",
  "unique": false,
  "separator": "\n"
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

describe("mention-extractor", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
