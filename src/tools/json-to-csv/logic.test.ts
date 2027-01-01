import { describe, expect, it } from "vitest";
import { convertArrayToCsv, jsonToCsv } from "./logic";

describe("json to csv", () => {
  it("collects headers and escapes commas and newlines", () => {
    expect(
      convertArrayToCsv([
        { name: "Ada", note: "a,b" },
        { name: "Lin", extra: "line\nbreak" }
      ])
    ).toBe('name,note,extra\nAda,"a,b",\nLin,,line\\nbreak');
  });

  it("rejects non-array JSON", () => {
    expect(jsonToCsv('{"name":"Ada"}').ok).toBe(false);
    expect(jsonToCsv('[{"name":"Ada"}]')).toEqual({ ok: true, value: "name\nAda" });
  });
});
