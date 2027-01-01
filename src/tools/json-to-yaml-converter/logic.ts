import JSON5 from "json5";
import { stringify as stringifyYaml } from "yaml";

export function jsonToYaml(input: string): { ok: true; value: string } | { ok: false; error: string } {
  try {
    return { ok: true, value: stringifyYaml(JSON5.parse(input)) };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Invalid JSON" };
  }
}
