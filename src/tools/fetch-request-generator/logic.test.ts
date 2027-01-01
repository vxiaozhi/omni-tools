import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "const response = await {{api}}({{url}}, {\n  method: \"{{method}}\",\n  headers: { \"Content-Type\": \"{{contentType}}\" },\n  body: JSON.stringify({{body}})\n});\nif (!response.ok) throw new Error(`HTTP ${response.status}`);\nconst data = await response.json();",
  "api": "fetch",
  "url": "https://api.example.com/items",
  "method": "POST",
  "contentType": "application/json",
  "body": "{ name: 'example' }"
};
const edgeValues = {
  "input": "",
  "api": "fetch",
  "url": "https://api.example.com/items",
  "method": "POST",
  "contentType": "application/json",
  "body": "{ name: 'example' }"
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

describe("fetch-request-generator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
