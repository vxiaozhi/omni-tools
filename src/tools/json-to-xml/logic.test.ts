import { describe, expect, it } from "vitest";
import { jsonToXml } from "./logic";

describe("JSON to XML", () => {
  it("converts compact JSON", () => {
    const result = jsonToXml('{"a":{"_attributes":{"x":"1"}}}');
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value).toContain('<a x="1"/>');
  });
});
