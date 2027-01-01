import QRCode, { type QRCodeErrorCorrectionLevel } from "qrcode";

export type QrErrorLevel = "low" | "medium" | "quartile" | "high";

const levels: Record<QrErrorLevel, QRCodeErrorCorrectionLevel> = {
  low: "L",
  medium: "M",
  quartile: "Q",
  high: "H"
};

export interface QrOptions {
  foreground: string;
  background: string;
  level: QrErrorLevel;
  width?: number;
}

export function qrErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Unable to generate QR code";
}

export async function generateQrDataUrl(text: string, options: QrOptions): Promise<string> {
  if (!text.trim()) return "";
  return QRCode.toDataURL(text.trim(), {
    width: options.width ?? 512,
    margin: 2,
    errorCorrectionLevel: levels[options.level],
    color: {
      dark: normalizeColor(options.foreground),
      light: normalizeColor(options.background)
    }
  });
}

export function normalizeColor(value: string, fallback = "#000000ff"): string {
  const trimmed = value.trim();
  if (/^#[0-9a-f]{6}$/i.test(trimmed) || /^#[0-9a-f]{8}$/i.test(trimmed)) return trimmed;
  return fallback;
}

export function dataUrlPayload(dataUrl: string): string {
  const comma = dataUrl.indexOf(",");
  return comma >= 0 ? dataUrl.slice(comma + 1) : "";
}
