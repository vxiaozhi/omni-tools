import { HmacSHA1, enc } from "crypto-js";

const BASE32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

export function base32ToHex(base32: string): string {
  const bits = base32
    .toUpperCase()
    .replace(/=+$/, "")
    .split("")
    .map((char) => {
      const index = BASE32.indexOf(char);
      if (index < 0) throw new Error("Invalid Base32 character");
      return index.toString(2).padStart(5, "0");
    })
    .join("");
  return (bits.match(/.{1,8}/g) ?? [])
    .map((chunk) => Number.parseInt(chunk, 2).toString(16).padStart(2, "0"))
    .join("");
}

function hexToBytes(hex: string): number[] {
  return (hex.match(/.{1,2}/g) ?? []).map((char) => Number.parseInt(char, 16));
}

export function generateHOTP(key: string, counter = 0, digits = 6): string {
  const digest = HmacSHA1(
    enc.Hex.parse(counter.toString(16).padStart(16, "0")),
    enc.Hex.parse(base32ToHex(key))
  ).toString(enc.Hex);
  const bytes = hexToBytes(digest);
  if (bytes.length < 20) throw new Error("Unable to compute HMAC");
  const offset = bytes[19] & 0x0f;
  const value =
    ((bytes[offset] & 0x7f) << 24) |
    ((bytes[offset + 1] & 0xff) << 16) |
    ((bytes[offset + 2] & 0xff) << 8) |
    (bytes[offset + 3] & 0xff);
  return String(value % 10 ** digits).padStart(digits, "0");
}

export function generateTOTP(key: string, now = Date.now(), timeStep = 30, digits = 6): string {
  const counter = Math.floor(now / 1000 / timeStep);
  return generateHOTP(key, counter, digits);
}

export function verifyTOTP(key: string, token: string, now = Date.now(), window = 1, timeStep = 30): boolean {
  const counter = Math.floor(now / 1000 / timeStep);
  for (let delta = -window; delta <= window; delta++) {
    if (generateHOTP(key, counter + delta) === token) return true;
  }
  return false;
}

export function buildKeyUri(secret: string, app = "OmniTools", account = "demo-user"): string {
  return `otpauth://totp/${encodeURIComponent(app)}:${encodeURIComponent(account)}?issuer=${encodeURIComponent(app)}&secret=${encodeURIComponent(secret)}&algorithm=SHA1&digits=6&period=30`;
}

export function generateSecret(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return [...bytes].map((byte) => BASE32[byte % 32]).join("");
}
