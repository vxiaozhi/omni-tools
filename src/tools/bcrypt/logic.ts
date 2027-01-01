import { compareSync, hashSync } from "bcryptjs";

export function hashBcrypt(value: string, rounds = 10): string {
  if (!Number.isInteger(rounds) || rounds < 4 || rounds > 31) {
    throw new RangeError("Salt rounds must be an integer between 4 and 31");
  }
  return hashSync(value, rounds);
}

export function compareBcrypt(value: string, hash: string): boolean {
  if (!hash) return false;
  try {
    return compareSync(value, hash);
  } catch {
    return false;
  }
}
