import { Netmask } from "netmask";

export interface SubnetInfo {
  address: string;
  networkAddress: string;
  netmask: string;
  netmaskBinary: string;
  cidr: number;
  wildcardMask: string;
  size: number;
  first: string;
  last: string;
  broadcast: string | undefined;
  ipClass: string | undefined;
}

export type SubnetResult = { ok: true; value: SubnetInfo } | { ok: false; error: string };

export function getIpClass(ip: string): string | undefined {
  const first = Number(ip.split(".")[0]);
  if (!Number.isInteger(first) || first < 0 || first > 255) return undefined;
  if (first < 128) return "A";
  if (first < 192) return "B";
  if (first < 224) return "C";
  if (first < 240) return "D";
  return "E";
}

function parseNetmask(address: string): Netmask {
  const trimmed = address.trim();
  if (!trimmed) throw new Error("We cannot parse this address, check the format");
  return new Netmask(trimmed);
}

export function calculateSubnet(address: string): SubnetResult {
  try {
    const net = parseNetmask(address);
    return {
      ok: true,
      value: {
        address: address.trim(),
        networkAddress: net.base,
        netmask: net.mask,
        netmaskBinary: ("1".repeat(net.bitmask) + "0".repeat(32 - net.bitmask))
          .match(/.{8}/g)
          ?.join(".") ?? "",
        cidr: net.bitmask,
        wildcardMask: net.hostmask,
        size: net.size,
        first: net.first,
        last: net.last,
        broadcast: net.broadcast,
        ipClass: getIpClass(net.base)
      }
    };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "We cannot parse this address, check the format"
    };
  }
}

export function shiftSubnet(address: string, count: number): string {
  const net = parseNetmask(address);
  return net.next(count).toString();
}
