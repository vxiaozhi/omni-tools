import { asText, fail } from "./helpers";
import type { FieldValue, ToolResult } from "./types";

export type CodecOperation =
  | "base64-encode"
  | "base64-decode"
  | "base32-encode"
  | "base32-decode"
  | "base58-encode"
  | "base58-decode"
  | "hex-encode"
  | "hex-decode"
  | "binary-encode"
  | "binary-decode"
  | "octal-encode"
  | "octal-decode"
  | "url-encode"
  | "url-decode"
  | "html-encode"
  | "html-decode"
  | "unicode-escape"
  | "unicode-unescape"
  | "js-escape"
  | "js-unescape"
  | "rot13"
  | "caesar"
  | "atbash"
  | "morse-encode"
  | "morse-decode"
  | "nato-encode"
  | "ascii-codes"
  | "ascii-decode"
  | "reverse"
  | "leet"
  | "pig-latin";

const BASE32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
const BASE58 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
const MORSE: Record<string, string> = {
  A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....",
  I: "..", J: ".---", K: "-.-", L: ".-..", M: "--", N: "-.", O: "---", P: ".--.",
  Q: "--.-", R: ".-.", S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-",
  Y: "-.--", Z: "--..", "0": "-----", "1": ".----", "2": "..---", "3": "...--",
  "4": "....-", "5": ".....", "6": "-....", "7": "--...", "8": "---..", "9": "----.",
  ".": ".-.-.-", ",": "--..--", "?": "..--..", "!": "-.-.--", "/": "-..-.", "-": "-....-",
  "(": "-.--.", ")": "-.--.-", "&": ".-...", ":": "---...", ";": "-.-.-.", "=": "-...-",
  "+": ".-.-.", "_": "..--.-", '"': ".-..-.", "$": "...-..-", "@": ".--.-."
};
const MORSE_REVERSE = Object.fromEntries(Object.entries(MORSE).map(([key, value]) => [value, key]));
const NATO = [
  ["A", "Alfa"], ["B", "Bravo"], ["C", "Charlie"], ["D", "Delta"], ["E", "Echo"],
  ["F", "Foxtrot"], ["G", "Golf"], ["H", "Hotel"], ["I", "India"], ["J", "Juliett"],
  ["K", "Kilo"], ["L", "Lima"], ["M", "Mike"], ["N", "November"], ["O", "Oscar"],
  ["P", "Papa"], ["Q", "Quebec"], ["R", "Romeo"], ["S", "Sierra"], ["T", "Tango"],
  ["U", "Uniform"], ["V", "Victor"], ["W", "Whiskey"], ["X", "X-ray"], ["Y", "Yankee"],
  ["Z", "Zulu"]
] as const;
const NATO_MAP = Object.fromEntries(NATO);

function bytes(input: string): Uint8Array {
  return new TextEncoder().encode(input);
}

function fromBytes(input: Uint8Array): string {
  return new TextDecoder("utf-8", { fatal: true }).decode(input);
}

function toBinary(bytesValue: Uint8Array): string {
  let binary = "";
  for (const byte of bytesValue) binary += String.fromCharCode(byte);
  return binary;
}

function fromBinary(value: string): Uint8Array {
  const result = new Uint8Array(value.length);
  for (let index = 0; index < value.length; index++) result[index] = value.charCodeAt(index);
  return result;
}

function base64Encode(input: string): string {
  return btoa(toBinary(bytes(input)));
}

function base64Decode(input: string): string {
  const normalized = input.trim().replace(/-/g, "+").replace(/_/g, "/");
  return fromBytes(fromBinary(atob(normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "="))));
}

function base32Encode(input: string): string {
  const data = bytes(input);
  let bits = 0;
  let value = 0;
  let output = "";
  for (const byte of data) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      output += BASE32[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) output += BASE32[(value << (5 - bits)) & 31];
  while (output.length % 8) output += "=";
  return output;
}

function base32Decode(input: string): string {
  const clean = input.trim().toUpperCase().replace(/=+$/g, "");
  let bits = 0;
  let value = 0;
  const output: number[] = [];
  for (const char of clean) {
    const index = BASE32.indexOf(char);
    if (index < 0) throw new Error("Invalid Base32 input");
    value = (value << 5) | index;
    bits += 5;
    if (bits >= 8) {
      output.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  return fromBytes(new Uint8Array(output));
}

function base58Encode(input: string): string {
  const data = bytes(input);
  if (!data.length) return "";
  let leading = 0;
  while (leading < data.length && data[leading] === 0) leading++;
  let number = 0n;
  for (const byte of data) number = (number << 8n) | BigInt(byte);
  let output = "";
  while (number > 0n) {
    output = BASE58[Number(number % 58n)] + output;
    number /= 58n;
  }
  return "1".repeat(leading) + output;
}

function base58Decode(input: string): string {
  const clean = input.trim();
  if (!clean) return "";
  let leading = 0;
  while (clean[leading] === "1") leading++;
  let number = 0n;
  for (const char of clean) {
    const index = BASE58.indexOf(char);
    if (index < 0) throw new Error("Invalid Base58 input");
    number = number * 58n + BigInt(index);
  }
  const output: number[] = [];
  while (number > 0n) {
    output.unshift(Number(number & 255n));
    number >>= 8n;
  }
  return fromBytes(new Uint8Array([...Array(leading).fill(0), ...output]));
}

function enumerateUtf8(input: string): string[] {
  return [...input].map((char) => {
    const code = char.codePointAt(0) ?? 0;
    return code <= 0xffff
      ? `\\u${code.toString(16).padStart(4, "0")}`
      : `\\u{${code.toString(16)}}`;
  });
}

function decodeUnicode(input: string): string {
  return input
    .replace(/\\u\{([0-9a-f]+)\}/gi, (_, hex: string) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/\\u([0-9a-f]{4})/gi, (_, hex: string) => String.fromCharCode(Number.parseInt(hex, 16)));
}

function rotate(input: string, shift: number): string {
  return [...input]
    .map((char) => {
      const code = char.codePointAt(0) ?? 0;
      if (code >= 65 && code <= 90) return String.fromCharCode(65 + ((code - 65 + shift) % 26 + 26) % 26);
      if (code >= 97 && code <= 122) return String.fromCharCode(97 + ((code - 97 + shift) % 26 + 26) % 26);
      return char;
    })
    .join("");
}

function atbash(input: string): string {
  return [...input]
    .map((char) => {
      const code = char.codePointAt(0) ?? 0;
      if (code >= 65 && code <= 90) return String.fromCharCode(90 - (code - 65));
      if (code >= 97 && code <= 122) return String.fromCharCode(122 - (code - 97));
      return char;
    })
    .join("");
}

function htmlEncode(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function htmlDecode(input: string): string {
  const named: Record<string, string> = {
    amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\u00a0"
  };
  return input
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, decimal: string) => String.fromCodePoint(Number.parseInt(decimal, 10)))
    .replace(/&([a-z]+);/gi, (match, name: string) => named[name.toLocaleLowerCase()] ?? match);
}

function morseEncode(input: string): string {
  return input
    .toLocaleUpperCase()
    .split(/\s+/)
    .map((word) =>
      [...word]
        .map((char) => MORSE[char] ?? "")
        .filter(Boolean)
        .join(" ")
    )
    .join(" / ");
}

function morseDecode(input: string): string {
  return input
    .trim()
    .split(/\s*\/\s*/)
    .map((word) =>
      word
        .split(/\s+/)
        .filter(Boolean)
        .map((code) => MORSE_REVERSE[code] ?? "")
        .join("")
    )
    .join(" ");
}

function pigLatin(input: string): string {
  return input.replace(/[A-Za-z]+/g, (word) => {
    const match = word.match(/^([^AEIOUaeiou]*)(.*)$/);
    const start = match?.[1] ?? "";
    const rest = match?.[2] ?? word;
    return start ? `${rest}${start}ay` : `${word}way`;
  });
}

export function createCodecRunner(operation: CodecOperation) {
  return (values: Record<string, FieldValue>): ToolResult => {
    const input = asText(values.input);
    const separator = asText(values.separator) || " ";
    try {
      let output = "";
      switch (operation) {
        case "base64-encode": output = base64Encode(input); break;
        case "base64-decode": output = base64Decode(input); break;
        case "base32-encode": output = base32Encode(input); break;
        case "base32-decode": output = base32Decode(input); break;
        case "base58-encode": output = base58Encode(input); break;
        case "base58-decode": output = base58Decode(input); break;
        case "hex-encode": output = [...bytes(input)].map((byte) => byte.toString(16).padStart(2, "0")).join(separator); break;
        case "hex-decode": {
          const clean = input.replace(/\s|0x/gi, "");
          if (!clean || clean.length % 2 || !/^[0-9a-f]+$/i.test(clean)) throw new Error("Invalid hexadecimal input");
          output = fromBytes(new Uint8Array(clean.match(/.{2}/g)!.map((pair) => Number.parseInt(pair, 16))));
          break;
        }
        case "binary-encode": output = [...bytes(input)].map((byte) => byte.toString(2).padStart(8, "0")).join(separator); break;
        case "binary-decode": {
          const groups = input.trim().split(/\s+/).filter(Boolean);
          if (!groups.length || groups.some((group) => !/^[01]{8}$/.test(group))) throw new Error("Invalid binary input");
          output = fromBytes(new Uint8Array(groups.map((group) => Number.parseInt(group, 2))));
          break;
        }
        case "octal-encode": output = [...bytes(input)].map((byte) => byte.toString(8).padStart(3, "0")).join(separator); break;
        case "octal-decode": {
          const groups = input.trim().split(/\s+/).filter(Boolean);
          if (!groups.length || groups.some((group) => !/^[0-7]{1,3}$/.test(group))) throw new Error("Invalid octal input");
          output = fromBytes(new Uint8Array(groups.map((group) => Number.parseInt(group, 8))));
          break;
        }
        case "url-encode": output = encodeURIComponent(input); break;
        case "url-decode": output = decodeURIComponent(input); break;
        case "html-encode": output = htmlEncode(input); break;
        case "html-decode": output = htmlDecode(input); break;
        case "unicode-escape": output = enumerateUtf8(input).join(""); break;
        case "unicode-unescape": output = decodeUnicode(input); break;
        case "js-escape": output = JSON.stringify(input).slice(1, -1); break;
        case "js-unescape": output = JSON.parse(`"${input}"`) as string; break;
        case "rot13": output = rotate(input, 13); break;
        case "caesar": {
          const shift = Number(values.shift ?? 3);
          if (!Number.isFinite(shift)) throw new Error("Shift must be a valid number");
          output = rotate(input, shift);
          break;
        }
        case "atbash": output = atbash(input); break;
        case "morse-encode": output = morseEncode(input); break;
        case "morse-decode": output = morseDecode(input); break;
        case "nato-encode":
          output = [...input.toLocaleUpperCase()]
            .map((char) => NATO_MAP[char as keyof typeof NATO_MAP] ?? char)
            .join(" ");
          break;
        case "ascii-codes": output = [...input].map((char) => char.codePointAt(0)).join(separator); break;
        case "ascii-decode": {
          const codes = input.trim().split(/[\s,]+/).filter(Boolean).map(Number);
          if (!codes.length || codes.some((code) => !Number.isInteger(code) || code < 0 || code > 0x10ffff)) {
            throw new Error("Invalid character code list");
          }
          output = String.fromCodePoint(...codes);
          break;
        }
        case "reverse": output = [...input].reverse().join(""); break;
        case "leet":
          output = input
            .replace(/a/gi, "4").replace(/e/gi, "3").replace(/i/gi, "1")
            .replace(/o/gi, "0").replace(/s/gi, "5").replace(/t/gi, "7");
          break;
        case "pig-latin": output = pigLatin(input); break;
      }
      return { ok: true, text: output };
    } catch (error) {
      return fail(
        error instanceof Error ? `Invalid input: ${error.message}` : "Unable to encode or decode",
        error instanceof Error ? `输入无效：${error.message}` : "无法编码或解码"
      );
    }
  };
}
