import { asNumber, asText, fail, formatNumber, ok } from "./helpers";
import type { Copy, FieldValue, Locale, ToolResult } from "./types";

export interface UnitDefinition {
  id: string;
  label: Copy;
  factor: number;
  offset?: number;
  symbol?: string;
}

export interface UnitConfig {
  units: UnitDefinition[];
  note?: Copy;
}

export function createUnitRunner(config: UnitConfig) {
  const byId = new Map(config.units.map((unit) => [unit.id, unit]));
  return (values: Record<string, FieldValue>, locale: Locale = "en"): ToolResult => {
    const value = asNumber(values.value);
    const from = byId.get(asText(values.from));
    const to = byId.get(asText(values.to));
    if (!Number.isFinite(value)) return fail("Enter a valid value", "请输入有效数值");
    if (!from || !to) return fail("Choose both units", "请选择源单位和目标单位");
    const base = (value + (from.offset ?? 0)) * from.factor;
    const result = base / to.factor - (to.offset ?? 0);
    if (!Number.isFinite(result)) return fail("Unable to convert this value", "无法转换该数值");
    const formatted = formatNumber(result, locale, 8);
    return ok(
      [
        {
          label: { en: "Converted value", zh: "转换结果" },
          value: `${formatted}${to.symbol ? ` ${to.symbol}` : ""}`,
          mono: true
        },
        {
          label: { en: "Formula", zh: "换算关系" },
          value: `${formatNumber(value, locale, 8)} ${from.symbol ?? from.id} = ${formatted} ${to.symbol ?? to.id}`,
          mono: true
        }
      ],
      { text: `${formatted}${to.symbol ? ` ${to.symbol}` : ""}`, notice: config.note }
    );
  };
}
