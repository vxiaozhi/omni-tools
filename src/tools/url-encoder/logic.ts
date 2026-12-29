export type UrlMode = "encode" | "decode";
export type UrlResult = { ok: true; value: string } | { ok: false; error: string };

export function transformUrl(value: string, mode: UrlMode): UrlResult {
  try {
    return { ok: true, value: mode === "encode" ? encodeURIComponent(value) : decodeURIComponent(value) };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Invalid URL component" };
  }
}
