import { parse as parseToml } from "iarna-toml-esm";

export function tomlToJson(input: string): { ok: true; value: string } | { ok: false; error: string } {
  try {
    return { ok: true, value: JSON.stringify(parseToml(input), null, 2) };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Invalid TOML" };
  }
}
