export const UUID_V4_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function generateUuids(count: number, factory: () => string = () => crypto.randomUUID()): string[] {
  if (!Number.isInteger(count) || count < 1 || count > 100) {
    throw new RangeError("UUID count must be an integer between 1 and 100");
  }
  return Array.from({ length: count }, () => factory());
}
