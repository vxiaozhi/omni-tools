export function decodeSafeLink(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "";
  let url: URL;
  try {
    url = new URL(trimmed);
  } catch {
    throw new Error("Invalid SafeLinks URL provided");
  }
  if (!/\.safelinks\.protection\.outlook\.com$/i.test(url.hostname)) {
    throw new Error("Invalid SafeLinks URL provided");
  }
  const decoded = url.searchParams.get("url");
  if (!decoded) throw new Error("The url parameter is missing");
  return decoded;
}
