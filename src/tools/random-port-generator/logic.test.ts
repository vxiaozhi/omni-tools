import { describe, expect, it } from "vitest";
import { formatPort, generatePort } from "./logic";

describe("random port generator", () => {
  it("uses the full unprivileged port range", () => {
    expect(generatePort(() => 0)).toBe(1024);
    expect(generatePort(() => 0.999999)).toBe(65535);
    expect(formatPort(8080)).toBe("8080");
  });
});
