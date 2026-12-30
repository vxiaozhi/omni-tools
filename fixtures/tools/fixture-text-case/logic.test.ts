import { describe, expect, it } from "vitest";
import { transformCase } from "./logic";

describe("fixture plugin", () => {
  it("transforms case locally", () => {
    expect(transformCase("OmniTools", "upper")).toBe("OMNITOOLS");
    expect(transformCase("OmniTools", "lower")).toBe("omnitools");
  });
});
