import { parse, stringify } from "yaml";

export type YamlFormatResult = { ok: true; value: string } | { ok: false; error: string };

export function formatYaml(
  rawYaml: string,
  options: { indentSize?: number; sortKeys?: boolean } = {}
): YamlFormatResult {
  if (!rawYaml.trim()) return { ok: true, value: "" };
  try {
    const parsed = parse(rawYaml);
    return {
      ok: true,
      value: stringify(parsed, {
        indent: Math.min(10, Math.max(1, options.indentSize ?? 2)),
        sortMapEntries: options.sortKeys ?? false,
        lineWidth: 0
      })
    };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Provided YAML is not valid." };
  }
}

export function isValidYaml(rawYaml: string): boolean {
  return formatYaml(rawYaml).ok;
}
