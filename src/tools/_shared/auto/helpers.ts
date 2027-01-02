import type {
  Copy,
  FieldSpec,
  FieldValue,
  Locale,
  ResultRow,
  ResultTable,
  ToolResult
} from "./types";

export const text = (en: string, zh: string): Copy => ({ en, zh });

export function pick(copy: Copy | undefined, locale: Locale = "en"): string {
  return copy ? copy[locale] ?? copy.en : "";
}

export function asNumber(value: FieldValue | undefined): number {
  if (typeof value === "number") return value;
  if (typeof value === "string" && value.trim()) return Number(value);
  return Number.NaN;
}

export function asText(value: FieldValue | undefined): string {
  if (value === undefined || value === null) return "";
  return String(value);
}

export function asBoolean(value: FieldValue | undefined): boolean {
  return value === true || value === "true" || value === 1 || value === "1";
}

export function fail(en: string, zh: string): ToolResult {
  return { ok: false, error: { en, zh } };
}

export function ok(rows: ResultRow[], extra: Omit<Extract<ToolResult, { ok: true }>, "ok"> = {}): ToolResult {
  return { ok: true, rows, ...extra };
}

export function formatNumber(value: number, locale: Locale = "en", digits = 6): string {
  if (!Number.isFinite(value)) return value === Number.POSITIVE_INFINITY ? "∞" : "NaN";
  if (value === 0) return "0";
  const abs = Math.abs(value);
  if (abs >= 1e12 || abs < 1e-7) {
    return value.toExponential(4).replace(/\.?0+e/, "e");
  }
  const rounded = Number(value.toFixed(digits));
  return new Intl.NumberFormat(locale === "zh" ? "zh-CN" : "en-US", {
    maximumFractionDigits: digits
  }).format(rounded);
}

export function defaultValues(fields: FieldSpec[]): Record<string, FieldValue> {
  return Object.fromEntries(fields.map((field) => [field.id, field.defaultValue]));
}

export function requireText(value: FieldValue | undefined, en = "Input is required", zh = "请输入内容"): string {
  const input = asText(value);
  if (!input.trim()) throw new Error(`${en}|${zh}`);
  return input;
}

export function requireNumber(
  value: FieldValue | undefined,
  en = "A valid number is required",
  zh = "请输入有效数字"
): number {
  const number = asNumber(value);
  if (!Number.isFinite(number)) throw new Error(`${en}|${zh}`);
  return number;
}

export function fromThrown(error: unknown): ToolResult {
  if (error instanceof Error) {
    const [en, zh] = error.message.split("|");
    return fail(en || "Unable to calculate", zh || en || "无法计算");
  }
  return fail("Unable to calculate", "无法计算");
}

export function describeRows(rows: ResultRow[] | undefined, locale: Locale = "en"): string {
  if (!rows?.length) return "";
  return rows.map((row) => `${pick(row.label, locale)}: ${row.value}`).join("\n");
}

export function describeTable(table: ResultTable | undefined, locale: Locale = "en"): string {
  if (!table) return "";
  const escape = (value: string) =>
    /[",\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value;
  return [
    table.headers.map((header) => escape(pick(header, locale))).join(","),
    ...table.rows.map((row) => row.map(escape).join(","))
  ].join("\n");
}

export function lineItems(input: string): string[] {
  return input.replace(/\r\n?/g, "\n").split("\n");
}
