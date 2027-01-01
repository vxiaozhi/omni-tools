import JSON5 from "json5";

export type DifferenceStatus = "added" | "removed" | "updated" | "unchanged" | "children-updated";

export interface Difference {
  key: string | number;
  type: "object" | "array" | "value";
  status: DifferenceStatus;
  oldValue: unknown;
  value: unknown;
  children?: Difference[];
}

export type JsonDiffResult = { ok: true; diff: Difference } | { ok: false; error: string };

function typeOf(value: unknown): Difference["type"] {
  if (Array.isArray(value)) return "array";
  if (value !== null && typeof value === "object") return "object";
  return "value";
}

export function deepEqual(left: unknown, right: unknown): boolean {
  if (Object.is(left, right)) return true;
  const type = typeOf(left);
  if (type !== typeOf(right)) return false;
  if (type === "array") {
    const a = left as unknown[];
    const b = right as unknown[];
    return a.length === b.length && a.every((value, index) => deepEqual(value, b[index]));
  }
  if (type === "object") {
    const a = left as Record<string, unknown>;
    const b = right as Record<string, unknown>;
    const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
    return [...keys].every((key) => deepEqual(a[key], b[key]));
  }
  return false;
}

function statusOf(left: unknown, right: unknown): DifferenceStatus {
  if (left === undefined) return "added";
  if (right === undefined) return "removed";
  if (deepEqual(left, right)) return "unchanged";
  const leftType = typeOf(left);
  const rightType = typeOf(right);
  return leftType === rightType && leftType !== "value" ? "children-updated" : "updated";
}

function diffChildren(
  left: unknown,
  right: unknown,
  onlyDifferences: boolean
): Difference[] {
  if (Array.isArray(left) || Array.isArray(right)) {
    const a = Array.isArray(left) ? left : [];
    const b = Array.isArray(right) ? right : [];
    return Array.from({ length: Math.max(a.length, b.length) }, (_, index) =>
      makeDifference(a[index], b[index], index, onlyDifferences)
    ).filter((entry) => !onlyDifferences || entry.status !== "unchanged");
  }
  if (
    left !== null &&
    right !== null &&
    typeof left === "object" &&
    typeof right === "object"
  ) {
    const a = left as Record<string, unknown>;
    const b = right as Record<string, unknown>;
    const keys = Array.from(new Set([...Object.keys(a), ...Object.keys(b)]));
    return keys
      .map((key) => makeDifference(a[key], b[key], key, onlyDifferences))
      .filter((entry) => !onlyDifferences || entry.status !== "unchanged");
  }
  return [];
}

function makeDifference(
  left: unknown,
  right: unknown,
  key: string | number,
  onlyDifferences: boolean
): Difference {
  const leftType = typeOf(left);
  const rightType = typeOf(right);
  const type = leftType === rightType && leftType !== "value" ? leftType : typeOf(right === undefined ? left : right);
  const children =
    type !== "value" ? diffChildren(left, right, onlyDifferences) : undefined;
  return {
    key,
    type,
    status: statusOf(left, right),
    oldValue: left,
    value: right,
    ...(children ? { children } : {})
  };
}

export function diffJson(
  leftText: string,
  rightText: string,
  options: { onlyShowDifferences?: boolean } = {}
): JsonDiffResult {
  if (!leftText.trim() || !rightText.trim()) {
    return { ok: false, error: "Both JSON inputs are required." };
  }
  try {
    const left = JSON5.parse(leftText);
    const right = JSON5.parse(rightText);
    return {
      ok: true,
      diff: makeDifference(left, right, "", options.onlyShowDifferences ?? false)
    };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Invalid JSON." };
  }
}

export function formatDifferenceValue(value: unknown): string {
  if (value === undefined) return "undefined";
  return JSON.stringify(value);
}
