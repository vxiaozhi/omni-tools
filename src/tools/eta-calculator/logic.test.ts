import { describe, expect, it } from "vitest";
import { calculateEta, formatMsDuration } from "./logic";

describe("eta calculator", () => {
  it("calculates the end time from throughput", () => {
    const startedAt = 1_700_000_000_000;
    const result = calculateEta({
      unitCount: 500,
      unitPerTimeSpan: 5,
      timeSpan: 3,
      timeSpanUnitMultiplier: 60_000,
      startedAt
    });
    expect(result?.durationMs).toBe(18_000_000);
    expect(result?.endAt).toBe(startedAt + 18_000_000);
  });

  it("formats mixed durations", () => {
    expect(formatMsDuration(3_723_456)).toBe("1 hour 2 minutes 3 seconds 456 ms");
    expect(calculateEta({
      unitCount: 1,
      unitPerTimeSpan: 0,
      timeSpan: 1,
      timeSpanUnitMultiplier: 1000,
      startedAt: 0
    })).toBeNull();
  });
});
