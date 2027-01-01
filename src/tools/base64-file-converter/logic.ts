export function isValidBase64(value: string): boolean {
  const compact = value.replace(/\s+/g, "");
  if (!compact || compact.length % 4 === 1) return false;
  return /^[A-Za-z0-9+/]*={0,2}$/.test(compact);
}

export function bytesFromBase64(value: string): Uint8Array {
  const binary = atob(value.replace(/\s+/g, ""));
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index++) bytes[index] = binary.charCodeAt(index);
  return bytes;
}

export function detectMimeType(value: string): string {
  if (!isValidBase64(value)) return "";
  const bytes = bytesFromBase64(value).slice(0, 12);
  const ascii = String.fromCharCode(...bytes);
  if (bytes[0] === 0x89 && ascii.startsWith("\x89PNG")) return "image/png";
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (ascii.startsWith("GIF8")) return "image/gif";
  if (ascii.startsWith("%PDF")) return "application/pdf";
  if (ascii.startsWith("RIFF") && ascii.includes("WEBP")) return "image/webp";
  if (bytes.every((byte) => byte === 0 || (byte >= 9 && byte <= 13) || (byte >= 32 && byte <= 126))) {
    return "text/plain";
  }
  return "application/octet-stream";
}

export function extensionForMime(mime: string): string {
  return (
    {
      "image/png": "png",
      "image/jpeg": "jpg",
      "image/gif": "gif",
      "image/webp": "webp",
      "application/pdf": "pdf",
      "text/plain": "txt"
    }[mime] ?? "bin"
  );
}
