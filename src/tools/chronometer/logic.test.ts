import { describe, expect, it } from "vitest";
import { formatMs } from "./logic";

describe("chronometer", () => {
  it("formats elapsed milliseconds", () => {
    expect(formatMs(1234)).toBe("00:01.234");
    expect(formatMs(3_723_045)).toBe("01:02:03.045");
    expect(formatMs(-5)).toBe("00:00.000");
  });
});
