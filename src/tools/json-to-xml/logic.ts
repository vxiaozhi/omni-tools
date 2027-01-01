import JSON5 from "json5";
import convert from "xml-js";

export function jsonToXml(input: string): { ok: true; value: string } | { ok: false; error: string } {
  try {
    return { ok: true, value: convert.js2xml(JSON5.parse(input), { compact: true }) };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Invalid JSON" };
  }
}
