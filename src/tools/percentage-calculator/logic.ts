export function percentOf(percentage: number, value: number): number | null {
  if (!Number.isFinite(percentage) || !Number.isFinite(value)) return null;
  return (percentage / 100) * value;
}

export function whatPercent(x: number, y: number): number | null {
  if (!Number.isFinite(x) || !Number.isFinite(y) || y === 0) return null;
  return (100 * x) / y;
}

export function percentageChange(from: number, to: number): number | null {
  if (!Number.isFinite(from) || !Number.isFinite(to) || from === 0) return null;
  return ((to - from) / from) * 100;
}

export function formatPercentage(value: number | null): string {
  if (value === null || !Number.isFinite(value)) return "";
  return String(Math.round(value * 1e10) / 1e10);
}
