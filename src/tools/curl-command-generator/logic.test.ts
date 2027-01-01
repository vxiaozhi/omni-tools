import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "curl -X {{method}} \\\n  -H \"Content-Type: {{contentType}}\" \\\n  -H \"Authorization: Bearer {{token}}\" \\\n  --data '{{body}}' \\\n  \"{{url}}\"",
  "method": "POST",
  "url": "https://api.example.com/items",
  "contentType": "application/json",
  "token": "YOUR_TOKEN",
  "body": "{\"name\":\"example\"}"
};
const edgeValues = {
  "input": "",
  "method": "POST",
  "url": "https://api.example.com/items",
  "contentType": "application/json",
  "token": "YOUR_TOKEN",
  "body": "{\"name\":\"example\"}"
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

describe("curl-command-generator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
