import { describe, expect, it } from "vitest";
import { formatPercentage, percentOf, percentageChange, whatPercent } from "./logic";

describe("percentage calculator", () => {
  it("calculates each percentage operation", () => {
    expect(percentOf(20, 150)).toBe(30);
    expect(whatPercent(30, 150)).toBe(20);
    expect(percentageChange(80, 100)).toBe(25);
  });

  it("handles invalid divisions", () => {
    expect(whatPercent(1, 0)).toBeNull();
    expect(percentageChange(0, 10)).toBeNull();
    expect(formatPercentage(null)).toBe("");
  });
});
