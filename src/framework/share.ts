import { useEffect, useMemo, useState } from "react";

export function encodeShareState(value: unknown): string {
  const bytes = new TextEncoder().encode(JSON.stringify(value));
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

export function decodeShareState<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    const padded = raw.replaceAll("-", "+").replaceAll("_", "/").padEnd(Math.ceil(raw.length / 4) * 4, "=");
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes)) as T;
  } catch {
    return fallback;
  }
}

export function useShareState<T extends object>(fallback: T) {
  const [state, setState] = useState<T>(() => {
    const raw = new URLSearchParams(window.location.search).get("s");
    const decoded = decodeShareState<Partial<T>>(raw, {});
    return { ...fallback, ...decoded };
  });

  const shareUrl = useMemo(() => {
    const url = new URL(window.location.href);
    url.searchParams.set("s", encodeShareState(state));
    return url.toString();
  }, [state]);

  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set("s", encodeShareState(state));
    window.history.replaceState(null, "", url);
    window.dispatchEvent(new CustomEvent("omnitools:share-state"));
  }, [state]);

  return { state, setState, shareUrl };
}

export async function copyText(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    return false;
  }
}
