import { describe, expect, it } from "vitest";
import { calculateCidr } from "./logic";

describe("ipv4 range expander", () => {
  it("expands a range to the smallest covering CIDR", () => {
    expect(calculateCidr("192.168.1.1", "192.168.6.255")).toEqual({
      ok: true,
      value: {
        newStart: "192.168.0.0",
        newEnd: "192.168.7.255",
        newCidr: "192.168.0.0/21",
        newSize: 2048,
        oldSize: 1535
      }
    });
  });

  it("rejects reversed ranges", () => {
    expect(calculateCidr("192.168.2.1", "192.168.1.1").ok).toBe(false);
  });
});
