import { addMilliseconds, formatDuration } from "date-fns";

export interface EtaInput {
  unitCount: number;
  unitPerTimeSpan: number;
  timeSpan: number;
  timeSpanUnitMultiplier: number;
  startedAt: number;
}

export interface EtaResult {
  durationMs: number;
  endAt: number;
}

export function formatMsDuration(duration: number): string {
  const total = Math.max(0, Math.floor(duration));
  const ms = total % 1000;
  const secs = Math.floor((total - ms) / 1000) % 60;
  const mins = Math.floor((total - ms) / 60000) % 60;
  const hrs = Math.floor((total - ms) / 3600000);
  const durationCopy = formatDuration({ hours: hrs, minutes: mins, seconds: secs }) || "0 seconds";
  return durationCopy + (ms > 0 ? ` ${ms} ms` : "");
}

export function calculateEta(input: EtaInput): EtaResult | null {
  if (
    !Number.isFinite(input.unitCount) ||
    !Number.isFinite(input.unitPerTimeSpan) ||
    !Number.isFinite(input.timeSpan) ||
    !Number.isFinite(input.timeSpanUnitMultiplier) ||
    input.unitCount < 0 ||
    input.unitPerTimeSpan <= 0 ||
    input.timeSpan <= 0 ||
    input.timeSpanUnitMultiplier <= 0
  ) {
    return null;
  }
  const spanMs = input.timeSpan * input.timeSpanUnitMultiplier;
  const durationMs = input.unitCount / (input.unitPerTimeSpan / spanMs);
  return {
    durationMs,
    endAt: addMilliseconds(input.startedAt, durationMs).getTime()
  };
}
