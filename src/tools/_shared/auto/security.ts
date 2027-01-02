import { MD5, RIPEMD160, SHA3, SHA224, SHA384 } from "crypto-js";
import { asText, fail, formatNumber, ok } from "./helpers";
import type { FieldValue, Locale, ToolResult } from "./types";

export type SecurityOperation =
  | "crc32"
  | "crc16"
  | "adler32"
  | "fnv1a32"
  | "djb2"
  | "sdbm"
  | "md5"
  | "sha224"
  | "sha384"
  | "sha3-256"
  | "ripemd160"
  | "password-entropy"
  | "password-policy"
  | "secret-scan"
  | "pii-scan"
  | "email-redact"
  | "phone-redact"
  | "ip-mask"
  | "luhn-validate"
  | "luhn-append"
  | "url-safety"
  | "hash-identify"
  | "xor-cipher"
  | "vigenere"
  | "polybius"
  | "checksum-compare";

function crc32(input: string): number {
  let crc = 0xffffffff;
  for (const byte of new TextEncoder().encode(input)) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function crc16(input: string): number {
  let crc = 0xffff;
  for (const byte of new TextEncoder().encode(input)) {
    crc ^= byte << 8;
    for (let bit = 0; bit < 8; bit++) {
      crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
    }
  }
  return crc;
}

function adler32(input: string): number {
  let a = 1, b = 0;
  for (const byte of new TextEncoder().encode(input)) {
    a = (a + byte) % 65521;
    b = (b + a) % 65521;
  }
  return ((b << 16) | a) >>> 0;
}

function fnv1a32(input: string): number {
  let hash = 0x811c9dc5;
  for (const byte of new TextEncoder().encode(input)) {
    hash ^= byte;
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

function djb2(input: string): number {
  let hash = 5381;
  for (const byte of new TextEncoder().encode(input)) hash = Math.imul(hash, 33) + byte;
  return hash >>> 0;
}

function sdbm(input: string): number {
  let hash = 0;
  for (const byte of new TextEncoder().encode(input)) hash = byte + (hash << 6) + (hash << 16) - hash;
  return hash >>> 0;
}

function passwordEntropy(input: string): number {
  let pool = 0;
  if (/[a-z]/.test(input)) pool += 26;
  if (/[A-Z]/.test(input)) pool += 26;
  if (/\d/.test(input)) pool += 10;
  if (/[^A-Za-z0-9]/.test(input)) pool += 32;
  if (/[^\x00-\x7f]/.test(input)) pool += 100;
  return input.length ? Math.log2(Math.max(pool, 2)) * input.length : 0;
}

function luhnDigit(digits: string): number {
  let sum = 0;
  let doubleDigit = true;
  for (let index = digits.length - 1; index >= 0; index--) {
    let digit = Number(digits[index]);
    if (doubleDigit) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    doubleDigit = !doubleDigit;
  }
  return (10 - (sum % 10)) % 10;
}

function validLuhn(input: string): boolean {
  const clean = input.replace(/\D/g, "");
  if (clean.length < 2) return false;
  return luhnDigit(clean.slice(0, -1)) === Number(clean.at(-1));
}

function xorCipher(input: string, key: string): string {
  if (!key) throw new Error("Key is required");
  const inputBytes = new TextEncoder().encode(input);
  const keyBytes = new TextEncoder().encode(key);
  return [...inputBytes].map((byte, index) => byte ^ keyBytes[index % keyBytes.length]).map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function xorDecode(input: string, key: string): string {
  if (!key) throw new Error("Key is required");
  const clean = input.replace(/\s|0x/gi, "");
  if (!clean || clean.length % 2 || !/^[0-9a-f]+$/i.test(clean)) throw new Error("Ciphertext must be hexadecimal");
  const keyBytes = new TextEncoder().encode(key);
  const data = new Uint8Array(
    clean
      .match(/.{2}/g)!
      .map((pair, index) => Number.parseInt(pair, 16) ^ keyBytes[index % keyBytes.length])
  );
  return new TextDecoder("utf-8", { fatal: true }).decode(data);
}

function vigenere(input: string, key: string, decode: boolean): string {
  const cleanKey = key.toLocaleUpperCase().replace(/[^A-Z]/g, "");
  if (!cleanKey) throw new Error("Key must contain letters");
  let keyIndex = 0;
  return [...input].map((char) => {
    const code = char.codePointAt(0) ?? 0;
    const upper = code >= 65 && code <= 90;
    const lower = code >= 97 && code <= 122;
    if (!upper && !lower) return char;
    const base = upper ? 65 : 97;
    const shift = cleanKey.charCodeAt(keyIndex++ % cleanKey.length) - 65;
    const value = (code - base + (decode ? -shift : shift) + 26) % 26;
    return String.fromCharCode(base + value);
  }).join("");
}

const POLYBIUS = "ABCDEFGHIKLMNOPQRSTUVWXYZ";
function polybiusEncode(input: string): string {
  return [...input.toLocaleUpperCase()]
    .map((char) => {
      const normalized = char === "J" ? "I" : char;
      const index = POLYBIUS.indexOf(normalized);
      return index < 0 ? " " : `${Math.floor(index / 5) + 1}${(index % 5) + 1}`;
    })
    .join(" ");
}
function polybiusDecode(input: string): string {
  return input
    .trim()
    .split(/\s+/)
    .map((pair) => {
      if (!/^[1-5]{2}$/.test(pair)) return " ";
      const index = (Number(pair[0]) - 1) * 5 + Number(pair[1]) - 1;
      return POLYBIUS[index] ?? " ";
    })
    .join("");
}

function scanPatterns(input: string, patterns: [string, RegExp][]): { label: string; matches: string[] }[] {
  return patterns
    .map(([label, pattern]) => ({
      label,
      matches: [...input.matchAll(new RegExp(pattern.source, pattern.flags.includes("g") ? pattern.flags : `${pattern.flags}g`))].map((match) => match[0])
    }))
    .filter((item) => item.matches.length);
}

function identifyHash(input: string): string {
  const value = input.trim();
  if (/^[0-9a-f]{32}$/i.test(value)) return "MD5, NTLM, MD4, or a 128-bit hash";
  if (/^[0-9a-f]{40}$/i.test(value)) return "SHA-1 or RIPEMD-160";
  if (/^[0-9a-f]{56}$/i.test(value)) return "SHA-224";
  if (/^[0-9a-f]{64}$/i.test(value)) return "SHA-256, SHA3-256, BLAKE2s-256, or a 256-bit hash";
  if (/^[0-9a-f]{96}$/i.test(value)) return "SHA-384 or SHA3-384";
  if (/^[0-9a-f]{128}$/i.test(value)) return "SHA-512, SHA3-512, or BLAKE2b-512";
  if (/^\$2[aby]\$\d{2}\$/.test(value)) return "bcrypt password hash";
  if (/^\$argon2/.test(value)) return "Argon2 password hash";
  if (/^\$pbkdf2/i.test(value)) return "PBKDF2 hash string";
  return "Unrecognized hash format";
}

export function createSecurityRunner(operation: SecurityOperation) {
  return (values: Record<string, FieldValue>, locale: Locale = "en"): ToolResult => {
    const input = asText(values.input);
    const key = asText(values.key);
    try {
      if (operation === "crc32" || operation === "crc16" || operation === "adler32" || operation === "fnv1a32" || operation === "djb2" || operation === "sdbm") {
        const number =
          operation === "crc32" ? crc32(input) :
          operation === "crc16" ? crc16(input) :
          operation === "adler32" ? adler32(input) :
          operation === "fnv1a32" ? fnv1a32(input) :
          operation === "djb2" ? djb2(input) : sdbm(input);
        const hex = number.toString(16).padStart(operation === "crc32" || operation === "adler32" || operation === "fnv1a32" || operation === "djb2" || operation === "sdbm" ? 8 : 4, "0");
        return ok([
          { label: { en: "Hexadecimal", zh: "十六进制" }, value: hex, mono: true },
          { label: { en: "Unsigned decimal", zh: "无符号十进制" }, value: String(number >>> 0), mono: true }
        ], { text: hex });
      }
      if (operation === "md5" || operation === "sha224" || operation === "sha384" || operation === "sha3-256" || operation === "ripemd160") {
        const digest =
          operation === "md5" ? MD5(input) :
          operation === "sha224" ? SHA224(input) :
          operation === "sha384" ? SHA384(input) :
          operation === "sha3-256" ? SHA3(input, { outputLength: 256 }) : RIPEMD160(input);
        const text = digest.toString();
        return { ok: true, text };
      }
      if (operation === "password-entropy") {
        const entropy = passwordEntropy(input);
        const strength = entropy < 35 ? (locale === "zh" ? "很弱" : "Very weak") : entropy < 60 ? (locale === "zh" ? "较弱" : "Weak") : entropy < 80 ? (locale === "zh" ? "一般" : "Fair") : entropy < 110 ? (locale === "zh" ? "强" : "Strong") : (locale === "zh" ? "很强" : "Very strong");
        return ok([
          { label: { en: "Estimated entropy", zh: "估算熵值" }, value: `${formatNumber(entropy, locale, 1)} bits`, mono: true },
          { label: { en: "Strength", zh: "强度" }, value: strength }
        ], { text: `${formatNumber(entropy, locale, 1)} bits · ${strength}` });
      }
      if (operation === "password-policy") {
        const checks = [
          ["12+ characters", "至少 12 个字符", input.length >= 12],
          ["Uppercase letter", "包含大写字母", /[A-Z]/.test(input)],
          ["Lowercase letter", "包含小写字母", /[a-z]/.test(input)],
          ["Number", "包含数字", /\d/.test(input)],
          ["Symbol", "包含符号", /[^A-Za-z0-9\s]/.test(input)],
          ["No repeated run", "没有长重复字符", !/(.)\1{2,}/.test(input)],
          ["Not a common pattern", "不包含常见弱口令", !/(password|qwerty|123456|admin|letmein)/i.test(input)]
        ] as [string, string, boolean][];
        const passed = checks.filter((item) => item[2]).length;
        return ok(
          checks.map(([en, zh, pass]) => ({ label: { en, zh }, value: pass ? "✓" : "✗" })),
          { text: `${passed}/${checks.length} checks passed`, notice: { en: `${passed}/${checks.length} checks passed`, zh: `通过 ${passed}/${checks.length} 项检查` } }
        );
      }
      if (operation === "secret-scan") {
        const found = scanPatterns(input, [
          ["AWS access key", /AKIA[0-9A-Z]{16}/g],
          ["GitHub token", /gh[pousr]_[A-Za-z0-9_]{20,}/g],
          ["Slack token", /xox[baprs]-[A-Za-z0-9-]{10,}/g],
          ["JWT", /eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/g],
          ["Private key", /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/g],
          ["Bearer token", /Bearer\s+[A-Za-z0-9._~+/-]{16,}=*/g],
          ["Password assignment", /(?:password|passwd|pwd|secret|api[_-]?key)\s*[:=]\s*["'][^"']{6,}["']/gi]
        ]);
        if (!found.length) return { ok: true, text: locale === "zh" ? "未发现常见秘密模式" : "No common secret patterns found" };
        return ok(
          found.map((item) => ({ label: { en: item.label, zh: item.label }, value: String(item.matches.length) })),
          { text: found.map((item) => `${item.label}: ${item.matches.length}`).join("\n") }
        );
      }
      if (operation === "pii-scan") {
        const found = scanPatterns(input, [
          ["Email addresses", /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi],
          ["IPv4 addresses", /\b(?:\d{1,3}\.){3}\d{1,3}\b/g],
          ["Phone-like numbers", /(?<!\d)(?:\+?\d[\d -]{7,}\d)(?!\d)/g],
          ["Long numeric IDs", /\b\d{12,19}\b/g]
        ]);
        return ok(
          found.map((item) => ({ label: { en: item.label, zh: item.label }, value: String(item.matches.length) })),
          { text: found.length ? found.map((item) => `${item.label}: ${item.matches.length}`).join("\n") : (locale === "zh" ? "未发现明显个人信息模式" : "No obvious PII patterns found") }
        );
      }
      if (operation === "email-redact") {
        return { ok: true, text: input.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[email redacted]") };
      }
      if (operation === "phone-redact") {
        return { ok: true, text: input.replace(/(?<!\d)(?:\+?\d[\d -]{7,}\d)(?!\d)/g, "[phone redacted]") };
      }
      if (operation === "ip-mask") {
        return {
          ok: true,
          text: input.replace(/\b((?:\d{1,3}\.){3})\d{1,3}\b/g, "$1xxx")
        };
      }
      if (operation === "luhn-validate") {
        const clean = input.replace(/\D/g, "");
        const valid = validLuhn(clean);
        return ok([
          { label: { en: "Valid Luhn number", zh: "Luhn 校验" }, value: valid ? (locale === "zh" ? "是" : "Yes") : (locale === "zh" ? "否" : "No") },
          { label: { en: "Digits", zh: "数字位数" }, value: String(clean.length), mono: true }
        ], { text: valid ? "valid" : "invalid" });
      }
      if (operation === "luhn-append") {
        const clean = input.replace(/\D/g, "");
        if (clean.length < 2) throw new Error("Enter at least two digits");
        return { ok: true, text: clean + String(luhnDigit(clean)) };
      }
      if (operation === "url-safety") {
        let url: URL;
        try { url = new URL(input); } catch { throw new Error("Enter a complete URL including https://"); }
        const reasons: string[] = [];
        let score = 0;
        if (url.protocol !== "https:") { reasons.push("URL does not use HTTPS"); score += 2; }
        if (url.username || url.password) { reasons.push("URL contains embedded credentials"); score += 4; }
        if (url.hostname.startsWith("xn--") || url.hostname.includes(".xn--")) { reasons.push("Hostname uses Punycode"); score += 2; }
        if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(url.hostname)) { reasons.push("Hostname is a raw IP address"); score += 1; }
        if (/@|%2f|%00|%0d|%0a/i.test(url.href)) { reasons.push("URL contains encoded or ambiguous delimiters"); score += 2; }
        if (url.href.length > 120) { reasons.push("URL is unusually long"); score += 1; }
        if (/(?:bit\.ly|tinyurl\.com|t\.co|goo\.gl)$/i.test(url.hostname)) { reasons.push("URL uses a link shortener"); score += 1; }
        const level = score >= 5 ? "High" : score >= 2 ? "Medium" : "Low";
        return ok([
          { label: { en: "Heuristic risk", zh: "启发式风险" }, value: level },
          { label: { en: "Host", zh: "主机" }, value: url.hostname, mono: true },
          { label: { en: "Signals", zh: "风险信号" }, value: reasons.join("; ") || (locale === "zh" ? "未发现明显信号" : "No obvious signals") }
        ], { text: `${level}: ${reasons.join("; ") || "no obvious signals"}` });
      }
      if (operation === "hash-identify") return { ok: true, text: identifyHash(input) };
      if (operation === "xor-cipher") return { ok: true, text: asText(values.mode) === "decode" ? xorDecode(input, key) : xorCipher(input, key) };
      if (operation === "vigenere") return { ok: true, text: vigenere(input, key, asText(values.mode) === "decode") };
      if (operation === "polybius") return { ok: true, text: asText(values.mode) === "decode" ? polybiusDecode(input) : polybiusEncode(input) };
      if (operation === "checksum-compare") {
        const other = asText(values.second).trim().toLocaleLowerCase();
        const first = input.trim().toLocaleLowerCase();
        const match = Boolean(first) && first === other;
        return ok([{ label: { en: "Checksums match", zh: "校验值一致" }, value: match ? (locale === "zh" ? "是" : "Yes") : (locale === "zh" ? "否" : "No") }], { text: match ? "match" : "different" });
      }
      return fail("Unsupported security operation", "不支持的安全操作");
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      return fail(message || "Unable to process the input", message ? `处理失败：${message}` : "无法处理输入");
    }
  };
}
