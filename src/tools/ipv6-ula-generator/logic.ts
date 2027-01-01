import { SHA1 } from "crypto-js";
import { isValidMac, normalizeMac } from "../_shared/mac";

export interface Ipv6UlaResult {
  ula: string;
  firstRoutableBlock: string;
  lastRoutableBlock: string;
}

export function generateIpv6Ula(macAddress: string, timestamp = Date.now()): Ipv6UlaResult | null {
  if (!isValidMac(macAddress)) return null;
  const hash = SHA1(String(timestamp) + normalizeMac(macAddress)).toString();
  const suffix = hash.slice(30);
  const prefix = `fd${suffix.slice(0, 2)}:${suffix.slice(2, 6)}:${suffix.slice(6)}`;
  return {
    ula: `${prefix}::/48`,
    firstRoutableBlock: `${prefix}:0::/64`,
    lastRoutableBlock: `${prefix}:ffff::/64`
  };
}
