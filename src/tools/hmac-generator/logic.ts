import {
  HmacMD5,
  HmacRIPEMD160,
  HmacSHA1,
  HmacSHA224,
  HmacSHA256,
  HmacSHA3,
  HmacSHA384,
  HmacSHA512,
  enc,
  type lib
} from "crypto-js";

export const HMAC_ALGORITHMS = {
  MD5: HmacMD5,
  RIPEMD160: HmacRIPEMD160,
  SHA1: HmacSHA1,
  SHA3: HmacSHA3,
  SHA224: HmacSHA224,
  SHA256: HmacSHA256,
  SHA384: HmacSHA384,
  SHA512: HmacSHA512
} as const;

export type HmacAlgorithm = keyof typeof HMAC_ALGORITHMS;
export type OutputEncoding = "Hex" | "Base64" | "Base64url" | "Bin";

function hexToBinary(hex: string): string {
  let binary = "";
  for (let index = 0; index < hex.length; index += 2) {
    binary += String.fromCharCode(Number.parseInt(hex.slice(index, index + 2), 16));
  }
  return binary;
}

function formatWordArray(words: lib.WordArray, encoding: OutputEncoding): string {
  const hex = words.toString(enc.Hex);
  if (encoding === "Hex") return hex;
  if (encoding === "Bin") return hexToBinary(hex);
  if (encoding === "Base64") return words.toString(enc.Base64);
  return words.toString(enc.Base64).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}

export function computeHmac(
  text: string,
  key: string,
  algorithm: HmacAlgorithm,
  encoding: OutputEncoding
): string {
  return formatWordArray(HMAC_ALGORITHMS[algorithm](text, key), encoding);
}
