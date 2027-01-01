import { describe, expect, it } from "vitest";
import { yamlToToml } from "./logic";

describe("YAML to TOML", () => {
  it("converts a mapping", () => {
    const result = yamlToToml("title: OmniTools");
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value).toContain('title = "OmniTools"');
  });
});
