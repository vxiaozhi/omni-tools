import JSON5 from "json5";

export type CsvResult = { ok: true; value: string } | { ok: false; error: string };

export function csvHeaders(items: Record<string, unknown>[]): string[] {
  return Array.from(new Set(items.flatMap((item) => Object.keys(item))));
}

export function serializeCsvValue(value: unknown): string {
  if (value === null) return "null";
  if (value === undefined) return "";
  const text = typeof value === "object" ? JSON.stringify(value) : String(value);
  const escaped = text.replace(/\r/g, "\\r").replace(/\n/g, "\\n").replace(/"/g, '\\"');
  return escaped.includes(",") ? `"${escaped}"` : escaped;
}

export function convertArrayToCsv(items: Record<string, unknown>[]): string {
  if (items.length === 0) return "";
  const headers = csvHeaders(items);
  const rows = items.map((item) => headers.map((header) => serializeCsvValue(item[header])));
  return [headers.join(","), ...rows.map((row) => row.join(","))].join("\n");
}

export function jsonToCsv(input: string): CsvResult {
  if (!input.trim()) return { ok: true, value: "" };
  try {
    const parsed = JSON5.parse(input);
    if (!Array.isArray(parsed) || !parsed.every((item) => item && typeof item === "object" && !Array.isArray(item))) {
      return { ok: false, error: "JSON must be an array of objects." };
    }
    return { ok: true, value: convertArrayToCsv(parsed as Record<string, unknown>[]) };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Provided JSON is not valid." };
  }
}
