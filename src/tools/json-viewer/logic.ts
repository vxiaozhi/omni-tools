export type JsonMode = "format" | "minify";

export type JsonResult =
  | { ok: true; value: string }
  | { ok: false; error: string };

export function transformJson(input: string, mode: JsonMode, indent = 2): JsonResult {
  if (!input.trim()) return { ok: false, error: "Input is empty" };
  try {
    const parsed: unknown = JSON.parse(input);
    return {
      ok: true,
      value: mode === "minify" ? JSON.stringify(parsed) : JSON.stringify(parsed, null, indent)
    };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Invalid JSON" };
  }
}
