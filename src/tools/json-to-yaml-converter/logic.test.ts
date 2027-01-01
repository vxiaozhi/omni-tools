import { describe, expect, it } from "vitest";
import { jsonToYaml } from "./logic";

describe("JSON to YAML", () => {
  it("converts JSON5 input", () => {
    const result = jsonToYaml("{name:'OmniTools', local:true,}");
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value).toContain("name: OmniTools");
      expect(result.value).toContain("local: true");
    }
  });
});
