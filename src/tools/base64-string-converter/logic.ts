export type Base64Mode = "encode" | "decode";
export type Base64Result = { ok: true; value: string } | { ok: false; error: string };

function bytesToBase64(bytes: Uint8Array): string {
  let binary = "";
  for (let index = 0; index < bytes.length; index += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(index, index + 0x8000));
  }
  return btoa(binary);
}

export function transformBase64(input: string, mode: Base64Mode): Base64Result {
  try {
    if (mode === "encode") {
      return { ok: true, value: bytesToBase64(new TextEncoder().encode(input)) };
    }
    const normalized = input.replace(/\s+/g, "");
    if (!/^[A-Za-z0-9+/]*={0,2}$/.test(normalized) || normalized.length % 4 === 1) {
      return { ok: false, error: "Invalid Base64 input" };
    }
    const binary = atob(normalized);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    return { ok: true, value: new TextDecoder("utf-8", { fatal: true }).decode(bytes) };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Invalid Base64 input" };
  }
}
