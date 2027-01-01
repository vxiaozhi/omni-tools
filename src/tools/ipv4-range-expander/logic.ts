import { ipv4ToInt, isValidIpv4 } from "../ipv4-address-converter/logic";

export interface Ipv4RangeResult {
  newStart: string;
  newEnd: string;
  newCidr: string;
  newSize: number;
  oldSize: number;
}

export type RangeExpandResult = { ok: true; value: Ipv4RangeResult } | { ok: false; error: string };

function bitsToIp(value: number): string {
  const unsigned = value >>> 0;
  return `${unsigned >>> 24}.${(unsigned >>> 16) & 255}.${(unsigned >>> 8) & 255}.${unsigned & 255}`;
}

export function calculateCidr(startIp: string, endIp: string): RangeExpandResult {
  if (!isValidIpv4(startIp) || !isValidIpv4(endIp)) {
    return { ok: false, error: "Invalid IPv4 address" };
  }
  const start = ipv4ToInt(startIp);
  const end = ipv4ToInt(endIp);
  if (end < start) {
    return { ok: false, error: "The end IPv4 address is lower than the start IPv4 address." };
  }
  const startBits = start.toString(2).padStart(32, "0");
  const endBits = end.toString(2).padStart(32, "0");
  let mask = 32;
  for (let index = 0; index < 32; index++) {
    if (startBits[index] !== endBits[index]) {
      mask = index;
      break;
    }
  }
  const networkStartBits = startBits.slice(0, mask) + "0".repeat(32 - mask);
  const networkEndBits = endBits.slice(0, mask) + "1".repeat(32 - mask);
  const newStartValue = Number.parseInt(networkStartBits, 2);
  const newEndValue = Number.parseInt(networkEndBits, 2);
  const newStart = bitsToIp(newStartValue);
  return {
    ok: true,
    value: {
      newStart,
      newEnd: bitsToIp(newEndValue),
      newCidr: `${newStart}/${mask}`,
      newSize: newEndValue - newStartValue + 1,
      oldSize: end - start + 1
    }
  };
}
