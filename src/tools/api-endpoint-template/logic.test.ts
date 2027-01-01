import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "### {{method}} {{path}}\n\n{{summary}}\n\n**Request**\n\n```json\n{{request}}\n```\n\n**Response**\n\n```json\n{{response}}\n```",
  "method": "GET",
  "path": "/api/items",
  "summary": "List available items.",
  "request": "{}",
  "response": "{\"items\":[]}"
};
const edgeValues = {
  "input": "",
  "method": "GET",
  "path": "/api/items",
  "summary": "List available items.",
  "request": "{}",
  "response": "{\"items\":[]}"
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

describe("api-endpoint-template", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
