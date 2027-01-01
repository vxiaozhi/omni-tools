import { isValidCron } from "cron-validator";
import cronstrue from "cronstrue";

export interface CronDescribeOptions {
  verbose: boolean;
  use24HourTimeFormat: boolean;
  dayOfWeekStartIndexZero: boolean;
}

export type CronResult = { ok: true; value: string } | { ok: false; error: string };

export function isValidCronExpression(value: string): boolean {
  return isValidCron(value.trim(), { allowBlankDay: true, alias: true, seconds: true });
}

export function describeCron(value: string, options: CronDescribeOptions): CronResult {
  const trimmed = value.trim();
  if (!isValidCronExpression(trimmed)) return { ok: false, error: "This cron is invalid" };
  try {
    return {
      ok: true,
      value: cronstrue.toString(trimmed, {
        ...options,
        throwExceptionOnParseError: true
      })
    };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "This cron is invalid" };
  }
}

export const CRON_HELPERS = [
  ["*", "Any value", "* * * *", "Every minute"],
  ["-", "Range of values", "1-10 * * *", "Minutes 1 through 10"],
  [",", "List of values", "1,10 * * *", "At minutes 1 and 10"],
  ["/", "Step values", "*/10 * * *", "Every 10 minutes"],
  ["@yearly", "Once a year at midnight on January 1", "@yearly", "0 0 1 1 *"],
  ["@monthly", "Once a month at midnight on day 1", "@monthly", "0 0 1 * *"],
  ["@weekly", "Once a week at midnight on Sunday", "@weekly", "0 0 * * 0"],
  ["@daily", "Once a day at midnight", "@daily", "0 0 * * *"],
  ["@hourly", "Once an hour at the beginning of the hour", "@hourly", "0 * * * *"],
  ["@reboot", "Run at startup", "@reboot", ""]
] as const;
