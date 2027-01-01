import { AES, RC4, Rabbit, TripleDES, enc } from "crypto-js";

export type EncryptionAlgorithm = "AES" | "TripleDES" | "Rabbit" | "RC4";

const ALGORITHMS = { AES, TripleDES, Rabbit, RC4 };

export function encryptText(
  input: string,
  secret: string,
  algorithm: EncryptionAlgorithm
): { ok: true; value: string } | { ok: false; error: string } {
  if (!secret) return { ok: false, error: "Secret key is required" };
  try {
    return { ok: true, value: ALGORITHMS[algorithm].encrypt(input, secret).toString() };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Unable to encrypt" };
  }
}

export function decryptText(
  input: string,
  secret: string,
  algorithm: EncryptionAlgorithm
): { ok: true; value: string } | { ok: false; error: string } {
  if (!secret) return { ok: false, error: "Secret key is required" };
  try {
    const value = ALGORITHMS[algorithm].decrypt(input, secret).toString(enc.Utf8);
    if (!value && input) return { ok: false, error: "Unable to decrypt the provided text" };
    return { ok: true, value };
  } catch {
    return { ok: false, error: "Unable to decrypt the provided text" };
  }
}
