import { ulid } from "ulid";

export const ULID_PATTERN = /^[0-9A-HJKMNP-TV-Z]{26}$/;

export function generateUlids(count: number, factory: () => string = ulid): string[] {
  if (!Number.isInteger(count) || count < 1 || count > 100) {
    throw new RangeError("ULID count must be an integer between 1 and 100");
  }
  return Array.from({ length: count }, () => factory());
}
