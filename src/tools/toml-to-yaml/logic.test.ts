import { describe, expect, it } from "vitest";
import { tomlToYaml } from "./logic";

describe("TOML to YAML", () => {
  it("converts TOML input", () => {
    const result = tomlToYaml('title = "OmniTools"');
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value).toContain("title: OmniTools");
  });
});
