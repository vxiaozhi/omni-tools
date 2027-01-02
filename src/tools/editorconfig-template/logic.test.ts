import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "root = true\n\n[*]\ncharset = utf-8\nend_of_line = lf\ninsert_final_newline = true\nindent_style = {{indent}}\nindent_size = {{size}}\ntrim_trailing_whitespace = true",
  "indent": "space",
  "size": 2
};
const edgeValues = {
  "input": "",
  "indent": "space",
  "size": 2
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

describe("editorconfig-template", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
