import { isValidMacPrefix, normalizeMac } from "../_shared/mac";

const defaultByte = () =>
  Math.floor(Math.random() * 256)
    .toString(16)
    .padStart(2, "0");

export function splitMacPrefix(prefix: string): string[] {
  const clean = normalizeMac(prefix);
  const bytes: string[] = [];
  for (let index = 0; index < clean.length; index += 2) bytes.push(clean.slice(index, index + 2));
  return bytes;
}

export function generateRandomMacAddress(options: {
  prefix?: string;
  separator?: string;
  getRandomByte?: () => string;
} = {}): string {
  const { prefix = "", separator = ":", getRandomByte = defaultByte } = options;
  const prefixBytes = splitMacPrefix(prefix);
  const randomBytes = Array.from({ length: Math.max(0, 6 - prefixBytes.length) }, getRandomByte);
  return [...prefixBytes, ...randomBytes].join(separator).toLowerCase();
}

export function generateMacAddresses(options: {
  amount: number;
  prefix: string;
  separator: string;
  uppercase: boolean;
  getRandomByte?: () => string;
}): string[] {
  if (!isValidMacPrefix(options.prefix)) return [];
  const amount = Math.min(100, Math.max(1, Math.floor(options.amount)));
  return Array.from({ length: amount }, () => {
    const value = generateRandomMacAddress({
      prefix: options.prefix,
      separator: options.separator,
      getRandomByte: options.getRandomByte
    });
    return options.uppercase ? value.toUpperCase() : value.toLowerCase();
  });
}
