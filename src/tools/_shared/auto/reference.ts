import { asText, ok } from "./helpers";
import type { Copy, FieldValue, Locale, ResultTable, ToolResult } from "./types";

export interface ReferenceConfig {
  headers: Copy[];
  rows: string[][];
  limit?: number;
}

export function createReferenceRunner(config: ReferenceConfig) {
  return (values: Record<string, FieldValue>, locale: Locale = "en"): ToolResult => {
    const query = asText(values.query).trim().toLocaleLowerCase();
    const matched = query
      ? config.rows.filter((row) => row.some((cell) => cell.toLocaleLowerCase().includes(query)))
      : config.rows;
    const limit = config.limit ?? 500;
    const rows = matched.slice(0, limit);
    const table: ResultTable = { headers: config.headers, rows };
    return ok(
      [{
        label: { en: "Matches", zh: "匹配项" },
        value: `${rows.length} / ${config.rows.length}`,
        mono: true
      }],
      {
        table,
        text: rows.map((row) => row.join("\t")).join("\n")
      }
    );
  };
}
