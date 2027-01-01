export function generatePort(random: () => number = Math.random): number {
  const value = Math.min(0.999999999999, Math.max(0, random()));
  return 1024 + Math.floor(value * (65535 - 1024 + 1));
}

export function formatPort(port: number): string {
  return String(port);
}
