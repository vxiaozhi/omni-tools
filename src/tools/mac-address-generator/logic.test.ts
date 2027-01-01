import { describe, expect, it } from "vitest";
import { generateMacAddresses, generateRandomMacAddress, splitMacPrefix } from "./logic";

describe("mac address generator", () => {
  it("uses a supplied prefix and random bytes", () => {
    expect(splitMacPrefix("64:16:7F")).toEqual(["64", "16", "7F"]);
    expect(
      generateRandomMacAddress({
        prefix: "64:16:7F",
        separator: "-",
        getRandomByte: () => "ab"
      })
    ).toBe("64-16-7f-ab-ab-ab");
  });

  it("generates a requested number of addresses with casing", () => {
    const values = generateMacAddresses({
      amount: 2,
      prefix: "64:16:7F",
      separator: ":",
      uppercase: true,
      getRandomByte: () => "0a"
    });
    expect(values).toEqual(["64:16:7F:0A:0A:0A", "64:16:7F:0A:0A:0A"]);
    expect(generateMacAddresses({ amount: 1, prefix: "xyz", separator: ":", uppercase: true })).toEqual([]);
  });
});
