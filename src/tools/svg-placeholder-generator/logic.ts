export interface SvgPlaceholderOptions {
  width: number;
  height: number;
  fontSize: number;
  background: string;
  foreground: string;
  useExactSize: boolean;
  customText: string;
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function normalizeDimension(value: number, fallback: number): number {
  return Number.isFinite(value) ? Math.min(10000, Math.max(1, Math.floor(value))) : fallback;
}

export function generateSvgPlaceholder(options: SvgPlaceholderOptions): string {
  const width = normalizeDimension(options.width, 600);
  const height = normalizeDimension(options.height, 350);
  const fontSize = normalizeDimension(options.fontSize, 26);
  const text = options.customText.trim() || `${width}x${height}`;
  const sizeAttributes = options.useExactSize ? ` width="${width}" height="${height}"` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"${sizeAttributes}>
  <rect width="${width}" height="${height}" fill="${escapeXml(options.background)}"></rect>
  <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="monospace" font-size="${fontSize}px" fill="${escapeXml(options.foreground)}">${escapeXml(text)}</text>
</svg>`;
}

export function utf8ToBase64(value: string): string {
  const bytes = new TextEncoder().encode(value);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

export function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;base64,${utf8ToBase64(svg)}`;
}
