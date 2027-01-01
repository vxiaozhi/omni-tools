const DIGITS = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_";

export function convertInteger(value: string, fromBase: number, toBase: number): string {
  if (!Number.isInteger(fromBase) || !Number.isInteger(toBase) || fromBase < 2 || fromBase > 64 || toBase < 2 || toBase > 64) {
    throw new RangeError("Bases must be integers between 2 and 64");
  }
  const trimmed = value.trim();
  if (!trimmed) return "";
  const negative = trimmed.startsWith("-");
  const body = negative ? trimmed.slice(1) : trimmed;
  if (!body) throw new Error("Missing digits");
  let result = 0n;
  for (const char of body.toLowerCase()) {
    const digit = DIGITS.indexOf(char);
    if (digit < 0 || digit >= fromBase) throw new Error(`Digit '${char}' is invalid for base ${fromBase}`);
    result = result * BigInt(fromBase) + BigInt(digit);
  }
  if (result === 0n) return "0";
  let output = "";
  while (result > 0n) {
    output = DIGITS[Number(result % BigInt(toBase))] + output;
    result /= BigInt(toBase);
  }
  return negative ? `-${output}` : output;
}

export function convertIntegerAll(value: string, fromBase: number) {
  const lines = [
    ["Binary (2)", 2],
    ["Octal (8)", 8],
    ["Decimal (10)", 10],
    ["Hexadecimal (16)", 16],
    ["Base64 (64)", 64]
  ] as const;
  return lines.map(([label, base]) => `${label}: ${convertInteger(value, fromBase, base)}`).join("\n");
}
