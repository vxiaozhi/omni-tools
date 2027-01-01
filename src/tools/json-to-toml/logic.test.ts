import { describe, expect, it } from "vitest";
import { jsonToToml } from "./logic";

describe("JSON to TOML", () => {
  it("converts object input", () => {
    const result = jsonToToml('{"title":"OmniTools"}');
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value).toContain('title = "OmniTools"');
  });
});
