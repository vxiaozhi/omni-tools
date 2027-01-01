import { evaluate, format } from "mathjs";

export type MathResult = { ok: true; value: string } | { ok: false; error: string };

export function evaluateMath(expression: string): MathResult {
  const trimmed = expression.trim();
  if (!trimmed) return { ok: true, value: "" };
  try {
    const result = evaluate(trimmed);
    return { ok: true, value: format(result, { precision: 14 }) };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Unable to evaluate expression" };
  }
}
