export interface DateConversion {
  iso: string;
  utc: string;
  local: string;
  epochSeconds: number;
  epochMilliseconds: number;
}

export type DateResult = { ok: true; value: DateConversion } | { ok: false; error: string };

export function convertDateTime(input: string): DateResult {
  const trimmed = input.trim();
  if (!trimmed) return { ok: false, error: "Input is empty" };
  let date: Date;
  if (/^-?\d{10}$/.test(trimmed)) {
    date = new Date(Number(trimmed) * 1000);
  } else if (/^-?\d{13}$/.test(trimmed)) {
    date = new Date(Number(trimmed));
  } else {
    date = new Date(trimmed);
  }
  if (Number.isNaN(date.getTime())) return { ok: false, error: "Invalid date" };
  return {
    ok: true,
    value: {
      iso: date.toISOString(),
      utc: date.toUTCString(),
      local: date.toLocaleString(),
      epochSeconds: Math.floor(date.getTime() / 1000),
      epochMilliseconds: date.getTime()
    }
  };
}
