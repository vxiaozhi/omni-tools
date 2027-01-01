const ROMAN_VALUES: Array<[string, number]> = [
  ["M", 1000],
  ["CM", 900],
  ["D", 500],
  ["CD", 400],
  ["C", 100],
  ["XC", 90],
  ["L", 50],
  ["XL", 40],
  ["X", 10],
  ["IX", 9],
  ["V", 5],
  ["IV", 4],
  ["I", 1]
];
const ROMAN_RE = /^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/;

export function arabicToRoman(value: number): string {
  if (!Number.isInteger(value) || value < 1 || value > 3999) return "";
  let remaining = value;
  let result = "";
  for (const [symbol, amount] of ROMAN_VALUES) {
    while (remaining >= amount) {
      result += symbol;
      remaining -= amount;
    }
  }
  return result;
}

export function romanToArabic(value: string): number | null {
  const roman = value.trim().toUpperCase();
  if (!ROMAN_RE.test(roman)) return null;
  const values: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  return [...roman].reduce((total, char, index, chars) => {
    const current = values[char];
    const next = chars[index + 1] ? values[chars[index + 1]] : 0;
    return total + (next > current ? -current : current);
  }, 0);
}

export function convertRoman(value: string): string {
  const trimmed = value.trim();
  if (/^-?\d+$/.test(trimmed)) {
    const roman = arabicToRoman(Number(trimmed));
    if (!roman) throw new RangeError("Arabic numbers must be between 1 and 3999");
    return roman;
  }
  const arabic = romanToArabic(trimmed);
  if (arabic === null) throw new Error("Invalid Roman numeral");
  return String(arabic);
}
