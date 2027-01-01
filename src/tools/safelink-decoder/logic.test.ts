import { describe, expect, it } from "vitest";
import { decodeSafeLink } from "./logic";

describe("safe link decoder", () => {
  it("decodes an Outlook SafeLink", () => {
    expect(
      decodeSafeLink(
        "https://nam12.safelinks.protection.outlook.com/?url=https%3A%2F%2Fexample.com%2Fpath%3Fa%3D1&data=abc"
      )
    ).toBe("https://example.com/path?a=1");
  });

  it("rejects unrelated URLs", () => {
    expect(() => decodeSafeLink("https://example.com")).toThrow("Invalid SafeLinks URL");
  });
});
