import { describe, expect, it } from "vitest";
import { slugifyText } from "./logic";

describe("slugify string", () => {
  it("creates URL-safe slugs", () => {
    expect(slugifyText("Hello World! 你好")).toBe("hello-world");
  });
});
