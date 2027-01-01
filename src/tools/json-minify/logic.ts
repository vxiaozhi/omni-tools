import JSON5 from "json5";

export type MinifyResult = { ok: true; value: string } | { ok: false; error: string };

export function minifyJson(input: string): MinifyResult {
  if (!input.trim()) return { ok: true, value: "" };
  try {
    return { ok: true, value: JSON.stringify(JSON5.parse(input)) };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Provided JSON is not valid." };
  }
}
