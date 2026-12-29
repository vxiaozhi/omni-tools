export const PROGRESSIVE_THRESHOLD = 500;
export const PROGRESSIVE_PAGE_SIZE = 24;

export function initialVisibleCount(total: number): number {
  return total > PROGRESSIVE_THRESHOLD ? PROGRESSIVE_PAGE_SIZE : total;
}

export function nextVisibleCount(current: number, total: number): number {
  return Math.min(total, current + PROGRESSIVE_PAGE_SIZE);
}
