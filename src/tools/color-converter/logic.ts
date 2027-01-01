import { colord } from "colord";

export interface ColorResult {
  valid: boolean;
  hex: string;
  rgb: string;
  hsl: string;
  hsv: string;
}

export function convertColor(input: string): ColorResult {
  const color = colord(input.trim());
  if (!color.isValid()) {
    return { valid: false, hex: "", rgb: "", hsl: "", hsv: "" };
  }
  const rgb = color.toRgb();
  const hsl = color.toHsl();
  const hsv = color.toHsv();
  return {
    valid: true,
    hex: color.toHex(),
    rgb: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
    hsl: `hsl(${Math.round(hsl.h)}, ${Math.round(hsl.s)}%, ${Math.round(hsl.l)}%)`,
    hsv: `hsv(${Math.round(hsv.h)}, ${Math.round(hsv.s)}%, ${Math.round(hsv.v)}%)`
  };
}
