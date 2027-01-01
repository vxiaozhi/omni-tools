import convert from "xml-js";

export function xmlToJson(input: string): { ok: true; value: string } | { ok: false; error: string } {
  try {
    const parsed = convert.xml2js(input, { compact: true });
    return { ok: true, value: JSON.stringify(parsed, null, 2) };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Invalid XML" };
  }
}
