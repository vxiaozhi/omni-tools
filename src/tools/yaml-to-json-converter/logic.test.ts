import { describe, expect, it } from "vitest";
import { yamlToJson } from "./logic";

describe("YAML to JSON", () => {
  it("converts YAML mappings", () => {
    expect(yamlToJson("name: OmniTools\nlocal: true")).toEqual({
      ok: true,
      value: '{\n  "name": "OmniTools",\n  "local": true\n}'
    });
  });
});
