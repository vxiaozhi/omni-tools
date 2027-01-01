export interface ObfuscateOptions {
  replacementChar?: string;
  keepFirst?: number;
  keepLast?: number;
  keepSpace?: boolean;
}

export function obfuscateString(
  value: string,
  {
    replacementChar = "*",
    keepFirst = 4,
    keepLast = 0,
    keepSpace = true
  }: ObfuscateOptions = {}
): string {
  const first = Math.max(0, Math.floor(keepFirst));
  const last = Math.max(0, Math.floor(keepLast));
  const replacement = replacementChar || "*";
  return Array.from(value)
    .map((character, index, characters) => {
      if (keepSpace && character === " ") return character;
      return index < first || index >= characters.length - last ? character : replacement;
    })
    .join("");
}
