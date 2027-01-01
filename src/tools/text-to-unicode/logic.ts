export function textToUnicode(text: string): string {
  return [...text].map((char) => `&#${char.codePointAt(0)};`).join("");
}

export function unicodeToText(value: string): string {
  return value.replace(/&#(x?[0-9a-f]+);/gi, (match, code: string) => {
    const point = code.toLowerCase().startsWith("x") ? Number.parseInt(code.slice(1), 16) : Number.parseInt(code, 10);
    if (!Number.isFinite(point) || point < 0 || point > 0x10ffff) return match;
    return String.fromCodePoint(point);
  });
}
