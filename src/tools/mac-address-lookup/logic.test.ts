import { describe, expect, it } from "vitest";
import { lookupMacVendor } from "./logic";

describe("mac address lookup", () => {
  it("rejects malformed addresses", () => {
    expect(lookupMacVendor("not a mac")).toBeUndefined();
    expect(lookupMacVendor("20:37:06:12:34:56")).toBeTypeOf("string");
  });
});
