export type TextDiffType = "same" | "removed" | "added";

export interface TextDiffLine {
  type: TextDiffType;
  value: string;
}

export function diffLines(before: string, after: string): TextDiffLine[] {
  const left = before === "" ? [] : before.split(/\r?\n/);
  const right = after === "" ? [] : after.split(/\r?\n/);
  const rows = left.length;
  const cols = right.length;
  const table = Array.from({ length: rows + 1 }, () => new Uint32Array(cols + 1));
  for (let row = rows - 1; row >= 0; row--) {
    for (let col = cols - 1; col >= 0; col--) {
      table[row][col] =
        left[row] === right[col]
          ? table[row + 1][col + 1] + 1
          : Math.max(table[row + 1][col], table[row][col + 1]);
    }
  }
  const result: TextDiffLine[] = [];
  let row = 0;
  let col = 0;
  while (row < rows && col < cols) {
    if (left[row] === right[col]) {
      result.push({ type: "same", value: left[row] });
      row++;
      col++;
    } else if (table[row + 1][col] >= table[row][col + 1]) {
      result.push({ type: "removed", value: left[row++], });
    } else {
      result.push({ type: "added", value: right[col++] });
    }
  }
  while (row < rows) result.push({ type: "removed", value: left[row++] });
  while (col < cols) result.push({ type: "added", value: right[col++] });
  return result;
}

export function formatTextDiff(lines: TextDiffLine[]): string {
  const marker: Record<TextDiffType, string> = { same: " ", removed: "-", added: "+" };
  return lines.map((line) => `${marker[line.type]} ${line.value}`).join("\n");
}

export function diffStats(lines: TextDiffLine[]): { added: number; removed: number; unchanged: number } {
  return lines.reduce(
    (stats, line) => {
      if (line.type === "added") stats.added++;
      else if (line.type === "removed") stats.removed++;
      else stats.unchanged++;
      return stats;
    },
    { added: 0, removed: 0, unchanged: 0 }
  );
}
