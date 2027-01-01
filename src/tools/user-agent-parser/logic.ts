import { UAParser } from "ua-parser-js";

export interface UserAgentSummary {
  browser: { name?: string; version?: string };
  engine: { name?: string; version?: string };
  os: { name?: string; version?: string };
  device: { model?: string; type?: string; vendor?: string };
  cpu: { architecture?: string };
}

export function parseUserAgent(value: string): UserAgentSummary {
  const trimmed = value.trim();
  if (!trimmed) return { browser: {}, engine: {}, os: {}, device: {}, cpu: {} };
  const result = UAParser(trimmed);
  return {
    browser: result.browser,
    engine: result.engine,
    os: result.os,
    device: result.device,
    cpu: result.cpu
  };
}

export function formatUserAgentSummary(summary: UserAgentSummary): string {
  return JSON.stringify(summary, null, 2);
}
