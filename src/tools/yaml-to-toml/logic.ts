import { stringify as stringifyToml } from "iarna-toml-esm";
import { parse as parseYaml } from "yaml";

export function yamlToToml(input: string): { ok: true; value: string } | { ok: false; error: string } {
  try {
    const value = parseYaml(input);
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      return { ok: false, error: "TOML root must be a mapping" };
    }
    return { ok: true, value: stringifyToml(value) };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Invalid YAML" };
  }
}
