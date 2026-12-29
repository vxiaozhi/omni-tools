import { describe, expect, it } from "vitest";
import { transformJson } from "./logic";

describe("json viewer", () => {
  it("formats and minifies valid JSON", () => {
    expect(transformJson('{"a":1}', "format", 2)).toEqual({ ok: true, value: '{\n  "a": 1\n}' });
    expect(transformJson('{"a": 1}', "minify")).toEqual({ ok: true, value: '{"a":1}' });
  });

  it("returns an error for invalid input", () => {
    const result = transformJson("{invalid", "format");
    expect(result.ok).toBe(false);
  });
});
