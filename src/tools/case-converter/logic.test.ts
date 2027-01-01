import { describe, expect, it } from "vitest";
import { convertCases } from "./logic";

describe("case converter", () => {
  it("returns common naming styles", () => {
    const result = convertCases("hello world foo");
    expect(result).toContain("camelCase: helloWorldFoo");
    expect(result).toContain("CONSTANT_CASE: HELLO_WORLD_FOO");
    expect(result).toContain("snake_case: hello_world_foo");
  });
});
