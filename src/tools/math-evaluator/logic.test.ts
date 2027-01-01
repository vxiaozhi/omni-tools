import { describe, expect, it } from "vitest";
import { evaluateMath } from "./logic";

describe("math evaluator", () => {
  it("evaluates expressions", () => {
    expect(evaluateMath("2 + 3 * 4")).toEqual({ ok: true, value: "14" });
    const result = evaluateMath("sqrt(81)");
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value).toBe("9");
  });

  it("returns useful errors for invalid input", () => {
    expect(evaluateMath("2 +").ok).toBe(false);
  });
});
