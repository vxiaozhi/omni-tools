export function formatMs(msTotal: number): string {
  const total = Math.max(0, Math.floor(msTotal));
  const ms = total % 1000;
  const secs = Math.floor(total / 1000) % 60;
  const mins = Math.floor(total / 60_000) % 60;
  const hrs = Math.floor(total / 3_600_000);
  const hoursPrefix = hrs > 0 ? `${String(hrs).padStart(2, "0")}:` : "";
  return `${hoursPrefix}${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}.${String(ms).padStart(3, "0")}`;
}
