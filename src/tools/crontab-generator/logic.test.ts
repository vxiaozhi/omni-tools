import { describe, expect, it } from "vitest";
import { describeCron, isValidCronExpression } from "./logic";

describe("crontab generator", () => {
  const options = { verbose: true, use24HourTimeFormat: true, dayOfWeekStartIndexZero: true };
  it("describes valid expressions", () => {
    expect(isValidCronExpression("*/5 * * * *")).toBe(true);
    expect(describeCron("0 9 * * 1-5", options)).toEqual({
      ok: true,
      value: expect.stringContaining("09:00")
    });
  });

  it("rejects malformed expressions", () => {
    expect(isValidCronExpression("not a cron")).toBe(false);
    expect(describeCron("61 * * * *", options).ok).toBe(false);
  });
});
