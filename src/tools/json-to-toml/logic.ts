import { stringify as stringifyToml } from "iarna-toml-esm";
import JSON5 from "json5";

export function jsonToToml(input: string): { ok: true; value: string } | { ok: false; error: string } {
  try {
    const value = JSON5.parse(input);
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      return { ok: false, error: "TOML root must be an object" };
    }
    return { ok: true, value: stringifyToml(value) };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Invalid JSON" };
  }
}
