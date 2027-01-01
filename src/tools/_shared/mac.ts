export function normalizeMac(value: string): string {
  return value.trim().replace(/[.:\-\s]/g, "").toUpperCase();
}

export function isValidMac(value: string): boolean {
  return /^[0-9A-F]{12}$/.test(normalizeMac(value));
}

export function isValidMacPrefix(value: string): boolean {
  const clean = normalizeMac(value);
  return clean.length > 0 && clean.length <= 12 && clean.length % 2 === 0 && /^[0-9A-F]+$/.test(clean);
}
