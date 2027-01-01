import { parse as parseToml } from "iarna-toml-esm";
import { stringify as stringifyYaml } from "yaml";

export function tomlToYaml(input: string): { ok: true; value: string } | { ok: false; error: string } {
  try {
    return { ok: true, value: stringifyYaml(parseToml(input)) };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Invalid TOML" };
  }
}
