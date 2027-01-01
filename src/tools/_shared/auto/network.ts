import { asNumber, asText, fail, ok } from "./helpers";
import type { FieldValue, Locale, ToolResult } from "./types";

export type NetworkOperation =
  | "cidr-info"
  | "cidr-split"
  | "cidr-contains"
  | "cidr-overlap"
  | "ipv4-sort"
  | "ipv6-expand"
  | "ipv6-compress"
  | "ipv6-subnet"
  | "subnet-mask"
  | "port-range-expand"
  | "port-list-sort"
  | "url-query-builder";

function ipv4ToInt(input: string): number {
  const parts = input.trim().split(".");
  if (parts.length !== 4 || parts.some((part) => !/^\d{1,3}$/.test(part) || Number(part) > 255)) {
    throw new Error(`Invalid IPv4 address: ${input}`);
  }
  return parts.reduce((value, part) => (value * 256 + Number(part)) >>> 0, 0);
}

function intToIpv4(value: number): string {
  return [24, 16, 8, 0].map((shift) => (value >>> shift) & 255).join(".");
}

function parseCidr(input: string, defaultPrefix = 32): { value: number; prefix: number } {
  const [ip, rawPrefix] = input.trim().split("/");
  const prefix = rawPrefix === undefined ? defaultPrefix : Number(rawPrefix);
  if (!Number.isInteger(prefix) || prefix < 0 || prefix > 32) throw new Error("IPv4 prefix must be between 0 and 32");
  return { value: ipv4ToInt(ip), prefix };
}

function maskFor(prefix: number): number {
  return prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
}

function cidrRange(input: string): { network: number; broadcast: number; prefix: number; size: number } {
  const parsed = parseCidr(input);
  const mask = maskFor(parsed.prefix);
  const network = (parsed.value & mask) >>> 0;
  const broadcast = (network | (~mask >>> 0)) >>> 0;
  const size = 2 ** (32 - parsed.prefix);
  return { network, broadcast, prefix: parsed.prefix, size };
}

function ipv6Parts(input: string): number[] {
  const [address] = input.trim().toLocaleLowerCase().split("/");
  if ((address.match(/::/g) ?? []).length > 1) throw new Error("Invalid IPv6 address");
  const sides = address.split("::");
  const left = sides[0] ? sides[0].split(":") : [];
  const right = sides[1] ? sides[1].split(":") : [];
  const parts = sides.length === 2
    ? [...left, ...Array(8 - left.length - right.length).fill("0"), ...right]
    : left;
  if (parts.length !== 8 || parts.some((part) => !/^[0-9a-f]{1,4}$/.test(part))) {
    throw new Error("Invalid IPv6 address");
  }
  return parts.map((part) => Number.parseInt(part, 16));
}

function formatIpv6(parts: number[]): string {
  return parts.map((part) => part.toString(16)).join(":");
}

function expandIpv6(input: string): string {
  return ipv6Parts(input).map((part) => part.toString(16).padStart(4, "0")).join(":");
}

function compressIpv6(input: string): string {
  const parts = ipv6Parts(input).map((part) => part.toString(16));
  let bestStart = -1, bestLength = 0;
  for (let index = 0; index < parts.length; index++) {
    if (parts[index] !== "0") continue;
    let end = index;
    while (end < parts.length && parts[end] === "0") end++;
    if (end - index > bestLength) {
      bestStart = index;
      bestLength = end - index;
    }
    index = end - 1;
  }
  if (bestLength < 2) return parts.join(":");
  const left = parts.slice(0, bestStart).join(":");
  const right = parts.slice(bestStart + bestLength).join(":");
  return `${left}::${right}`;
}

function ipv6ToBigInt(input: string): bigint {
  return ipv6Parts(input).reduce((value, part) => (value << 16n) | BigInt(part), 0n);
}

function bigIntToIpv6(value: bigint): string {
  const parts = Array.from({ length: 8 }, (_, index) => Number((value >> BigInt((7 - index) * 16)) & 0xffffn));
  return compressIpv6(formatIpv6(parts));
}

function parsePorts(input: string): number[] {
  const result = new Set<number>();
  for (const token of input.split(/[\s,;]+/).filter(Boolean)) {
    const range = token.match(/^(\d+)-(\d+)$/);
    if (range) {
      const start = Number(range[1]), end = Number(range[2]);
      if (start < 1 || end > 65535 || start > end) throw new Error(`Invalid port range: ${token}`);
      if (end - start > 4096) throw new Error("Port range is too large");
      for (let port = start; port <= end; port++) result.add(port);
    } else {
      const port = Number(token);
      if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error(`Invalid port: ${token}`);
      result.add(port);
    }
  }
  return [...result];
}

export function createNetworkRunner(operation: NetworkOperation) {
  return (values: Record<string, FieldValue>, locale: Locale = "en"): ToolResult => {
    try {
      if (operation === "cidr-info") {
        const input = asText(values.cidr);
        const range = cidrRange(input);
        const hostCount = range.prefix === 32 ? 1n : range.prefix === 31 ? 2n : 2n ** BigInt(32 - range.prefix) - 2n;
        return ok([
          { label: { en: "Network", zh: "网络地址" }, value: `${intToIpv4(range.network)}/${range.prefix}`, mono: true },
          { label: { en: "Broadcast", zh: "广播地址" }, value: intToIpv4(range.broadcast), mono: true },
          { label: { en: "Usable host range", zh: "可用主机范围" }, value: hostCount <= 0n ? "—" : `${intToIpv4(range.network + 1)} – ${intToIpv4(range.broadcast - 1)}`, mono: true },
          { label: { en: "Usable hosts", zh: "可用主机数" }, value: hostCount.toString(), mono: true },
          { label: { en: "Subnet mask", zh: "子网掩码" }, value: intToIpv4(maskFor(range.prefix)), mono: true },
          { label: { en: "Wildcard mask", zh: "反掩码" }, value: intToIpv4((~maskFor(range.prefix)) >>> 0), mono: true }
        ]);
      }
      if (operation === "cidr-split") {
        const range = cidrRange(asText(values.cidr));
        const prefix = asNumber(values.prefix);
        if (!Number.isInteger(prefix) || prefix <= range.prefix || prefix > 32) throw new Error("New prefix must be larger than the source prefix and at most 32");
        const count = 2 ** (prefix - range.prefix);
        if (count > 128) throw new Error("This split would create more than 128 subnets");
        const size = 2 ** (32 - prefix);
        const lines = Array.from({ length: count }, (_, index) => `${intToIpv4((range.network + index * size) >>> 0)}/${prefix}`);
        return { ok: true, text: lines.join("\n"), rows: [{ label: { en: "Subnets", zh: "子网数量" }, value: String(count) }] };
      }
      if (operation === "cidr-contains" || operation === "cidr-overlap") {
        const first = cidrRange(asText(values.cidr1));
        const second = cidrRange(asText(values.cidr2));
        const contains = first.network <= second.network && first.broadcast >= second.broadcast;
        const overlap = first.network <= second.broadcast && second.network <= first.broadcast;
        const result = operation === "cidr-contains" ? contains : overlap;
        return ok([
          { label: { en: operation === "cidr-contains" ? "First contains second" : "Networks overlap", zh: operation === "cidr-contains" ? "前者包含后者" : "网络是否重叠" }, value: result ? (locale === "zh" ? "是" : "Yes") : (locale === "zh" ? "否" : "No") }
        ], { text: result ? "true" : "false" });
      }
      if (operation === "ipv4-sort") {
        const addresses = asText(values.input).split(/[\s,;]+/).filter(Boolean);
        if (!addresses.length) throw new Error("Enter one or more IPv4 addresses");
        const sorted = addresses.map((address) => ({ address, value: ipv4ToInt(address) })).sort((a, b) => a.value - b.value).map((item) => item.address);
        return { ok: true, text: sorted.join("\n") };
      }
      if (operation === "ipv6-expand") return { ok: true, text: expandIpv6(asText(values.input)) };
      if (operation === "ipv6-compress") return { ok: true, text: compressIpv6(asText(values.input)) };
      if (operation === "ipv6-subnet") {
        const input = asText(values.cidr);
        const [address, prefixRaw] = input.trim().split("/");
        const prefix = prefixRaw === undefined ? 128 : Number(prefixRaw);
        if (!Number.isInteger(prefix) || prefix < 0 || prefix > 128) throw new Error("IPv6 prefix must be between 0 and 128");
        const source = ipv6ToBigInt(address);
        const hostBits = BigInt(128 - prefix);
        const hostMask = hostBits === 0n ? 0n : (1n << hostBits) - 1n;
        const network = source & ~hostMask;
        const last = network | hostMask;
        return ok([
          { label: { en: "Network", zh: "网络地址" }, value: `${bigIntToIpv6(network)}/${prefix}`, mono: true },
          { label: { en: "First address", zh: "首个地址" }, value: bigIntToIpv6(network), mono: true },
          { label: { en: "Last address", zh: "末个地址" }, value: bigIntToIpv6(last), mono: true },
          { label: { en: "Addresses", zh: "地址数量" }, value: (1n << hostBits).toString(), mono: true }
        ]);
      }
      if (operation === "subnet-mask") {
        const prefix = asNumber(values.prefix);
        if (!Number.isInteger(prefix) || prefix < 0 || prefix > 32) throw new Error("Prefix must be between 0 and 32");
        const mask = maskFor(prefix);
        return ok([
          { label: { en: "Subnet mask", zh: "子网掩码" }, value: intToIpv4(mask), mono: true },
          { label: { en: "Wildcard mask", zh: "反掩码" }, value: intToIpv4((~mask) >>> 0), mono: true },
          { label: { en: "Addresses", zh: "地址数量" }, value: String(2 ** (32 - prefix)), mono: true },
          { label: { en: "Usable hosts", zh: "可用主机数" }, value: prefix >= 31 ? String(2 ** (32 - prefix)) : String(2 ** (32 - prefix) - 2), mono: true }
        ]);
      }
      if (operation === "port-range-expand") {
        const start = asNumber(values.start), end = asNumber(values.end);
        if (!Number.isInteger(start) || !Number.isInteger(end) || start < 1 || end > 65535 || start > end) throw new Error("Enter a valid port range between 1 and 65535");
        if (end - start > 4095) throw new Error("Expand at most 4096 ports at once");
        return { ok: true, text: Array.from({ length: end - start + 1 }, (_, index) => start + index).join("\n") };
      }
      if (operation === "port-list-sort") {
        const ports = parsePorts(asText(values.input));
        if (!ports.length) throw new Error("Enter at least one port");
        return { ok: true, text: ports.sort((a, b) => a - b).join(", "), rows: [{ label: { en: "Unique ports", zh: "不重复端口" }, value: String(ports.length) }] };
      }
      if (operation === "url-query-builder") {
        const base = asText(values.base).trim();
        if (!base) throw new Error("Base URL is required");
        const url = new URL(base);
        for (const line of asText(values.params).replace(/\r\n?/g, "\n").split("\n")) {
          if (!line.trim()) continue;
          const index = line.indexOf("=");
          if (index < 1) throw new Error(`Invalid parameter line: ${line}`);
          url.searchParams.set(line.slice(0, index).trim(), line.slice(index + 1).trim());
        }
        return { ok: true, text: url.toString() };
      }
      return fail("Unsupported network operation", "不支持的网络操作");
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      return fail(message || "Unable to calculate this network value", message ? `网络计算失败：${message}` : "无法进行网络计算");
    }
  };
}
