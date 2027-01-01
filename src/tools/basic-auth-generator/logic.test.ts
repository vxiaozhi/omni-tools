import { describe, expect, it } from "vitest";
import { generateBasicAuth } from "./logic";

describe("Basic auth generator", () => {
  it("encodes credentials as UTF-8 base64", () => {
    expect(generateBasicAuth("aladdin", "opensesame")).toBe("Authorization: Basic YWxhZGRpbjpvcGVuc2VzYW1l");
    expect(generateBasicAuth("你", "好")).toContain("Authorization: Basic ");
  });
});
