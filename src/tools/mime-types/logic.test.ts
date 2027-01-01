import { describe, expect, it } from "vitest";
import { lookupExtensions, lookupMimeType } from "./logic";

describe("MIME types", () => {
  it("maps extensions and MIME types", () => {
    expect(lookupMimeType(".json")).toBe("application/json");
    expect(lookupExtensions("application/json")).toContain("json");
  });
});
