const octetPattern = /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/;

export interface Ipv4Conversions {
  decimal: string;
  hexadecimal: string;
  binary: string;
  ipv6: string;
  ipv6Short: string;
}

export type Ipv4Result = { ok: true; value: Ipv4Conversions } | { ok: false; error: string };

export function isValidIpv4(value: string): boolean {
  const parts = value.trim().split(".");
  return parts.length === 4 && parts.every((part) => octetPattern.test(part));
}

export function ipv4ToInt(value: string): number {
  if (!isValidIpv4(value)) return 0;
  return value
    .trim()
    .split(".")
    .reduce((total, part) => ((total << 8) | Number(part)) >>> 0, 0);
}

export function intToIpv4(value: number): string {
  const unsigned = value >>> 0;
  return `${unsigned >>> 24}.${(unsigned >>> 16) & 255}.${(unsigned >>> 8) & 255}.${unsigned & 255}`;
}

export function ipv4ToIpv6(value: string, prefix = "0000:0000:0000:0000:0000:ffff:"): string {
  if (!isValidIpv4(value)) return "";
  const octets = value.trim().split(".").map((part) => Number(part).toString(16).padStart(2, "0"));
  return prefix + octets.slice(0, 2).join("") + ":" + octets.slice(2, 4).join("");
}

export function convertIpv4(value: string): Ipv4Result {
  if (!isValidIpv4(value)) return { ok: false, error: "Invalid IPv4 address" };
  const decimal = ipv4ToInt(value);
  return {
    ok: true,
    value: {
      decimal: String(decimal),
      hexadecimal: decimal.toString(16).toUpperCase().padStart(8, "0"),
      binary: decimal.toString(2).padStart(32, "0"),
      ipv6: ipv4ToIpv6(value),
      ipv6Short: ipv4ToIpv6(value, "::ffff:")
    }
  };
}
