export type CaseMode = "upper" | "lower";

export function transformCase(input: string, mode: CaseMode): string {
  return mode === "upper" ? input.toUpperCase() : input.toLowerCase();
}
