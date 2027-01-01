import { describe, expect, it } from "vitest";
import { generateIpv6Ula } from "./logic";

describe("ipv6 ula generator", () => {
  it("creates deterministic ULA blocks for a timestamp and MAC", () => {
    const first = generateIpv6Ula("20:37:06:12:34:56", 1700000000000);
    const second = generateIpv6Ula("20-37-06-12-34-56", 1700000000000);
    expect(first).toEqual(second);
    expect(first?.ula).toMatch(/^fd[0-9a-f]{2}:[0-9a-f]{4}:[0-9a-f]{4}::\/48$/);
    expect(first?.firstRoutableBlock).toContain(":0::/64");
    expect(first?.lastRoutableBlock).toContain(":ffff::/64");
  });

  it("rejects invalid MAC addresses", () => {
    expect(generateIpv6Ula("invalid")).toBeNull();
  });
});
