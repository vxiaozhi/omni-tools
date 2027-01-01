import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "location {{path}} {\n  proxy_pass {{upstream}};\n  proxy_set_header Host $host;\n  proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n  proxy_set_header X-Forwarded-Proto $scheme;\n}",
  "path": "/api/",
  "upstream": "http://127.0.0.1:8080"
};
const edgeValues = {
  "input": "",
  "path": "/api/",
  "upstream": "http://127.0.0.1:8080"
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

describe("nginx-location-generator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
