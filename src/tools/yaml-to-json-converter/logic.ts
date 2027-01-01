import { parse as parseYaml } from "yaml";

export function yamlToJson(input: string): { ok: true; value: string } | { ok: false; error: string } {
  try {
    return { ok: true, value: JSON.stringify(parseYaml(input), null, 2) };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Invalid YAML" };
  }
}
