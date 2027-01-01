import { describe, expect, it } from "vitest";
import { convertIpv4, intToIpv4, ipv4ToInt, isValidIpv4 } from "./logic";

describe("ipv4 address converter", () => {
  it("converts decimal, hex, binary and mapped IPv6", () => {
    const result = convertIpv4("192.168.1.1");
    expect(result).toEqual({
      ok: true,
      value: {
        decimal: "3232235777",
        hexadecimal: "C0A80101",
        binary: "11000000101010000000000100000001",
        ipv6: "0000:0000:0000:0000:0000:ffff:c0a8:0101",
        ipv6Short: "::ffff:c0a8:0101"
      }
    });
  });

  it("rejects invalid addresses", () => {
    expect(isValidIpv4("256.1.1.1")).toBe(false);
    expect(convertIpv4("1.2.3").ok).toBe(false);
    expect(ipv4ToInt("1.2.3.4")).toBe(16909060);
    expect(intToIpv4(16909060)).toBe("1.2.3.4");
  });
});
