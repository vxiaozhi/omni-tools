import { describe, expect, it } from "vitest";
import { tomlToJson } from "./logic";

describe("TOML to JSON", () => {
  it("converts TOML input", () => {
    expect(tomlToJson('title = "OmniTools"\nlocal = true')).toEqual({
      ok: true,
      value: '{\n  "title": "OmniTools",\n  "local": true\n}'
    });
  });
});
