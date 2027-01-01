import { describe, expect, it } from "vitest";
import { calculateSubnet, getIpClass, shiftSubnet } from "./logic";

describe("ipv4 subnet calculator", () => {
  it("calculates a /24 subnet", () => {
    const result = calculateSubnet("192.168.0.1/24");
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.value.networkAddress).toBe("192.168.0.0");
    expect(result.value.broadcast).toBe("192.168.0.255");
    expect(result.value.size).toBe(256);
    expect(result.value.ipClass).toBe("C");
    expect(result.value.netmaskBinary).toBe("11111111.11111111.11111111.00000000");
  });

  it("moves between blocks", () => {
    expect(shiftSubnet("192.168.0.0/24", 1)).toBe("192.168.1.0/24");
    expect(shiftSubnet("192.168.0.0/24", -1)).toBe("192.167.255.0/24");
    expect(getIpClass("10.0.0.1")).toBe("A");
  });
});
