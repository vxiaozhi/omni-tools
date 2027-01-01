import { describe, expect, it } from "vitest";
import { minifyJson } from "./logic";

describe("json minify", () => {
  it("minifies valid JSON5", () => {
    expect(minifyJson("{ hello: 'world', count: 2 }")).toEqual({
      ok: true,
      value: '{"hello":"world","count":2}'
    });
  });

  it("reports invalid JSON", () => {
    expect(minifyJson("{").ok).toBe(false);
  });
});
