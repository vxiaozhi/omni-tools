import { asBoolean, asNumber, asText, fail } from "./helpers";
import type { FieldValue, Locale, ToolResult } from "./types";

export type CssOperation =
  | "gradient"
  | "radial-gradient"
  | "conic-gradient"
  | "box-shadow"
  | "text-shadow"
  | "border-radius"
  | "transform"
  | "transition"
  | "animation"
  | "filter"
  | "clip-path-circle"
  | "clip-path-polygon"
  | "flexbox"
  | "grid"
  | "glassmorphism"
  | "neumorphism"
  | "button-style"
  | "card-style"
  | "badge-style"
  | "input-style"
  | "tooltip-style"
  | "spinner-style"
  | "skeleton-style"
  | "ribbon-style"
  | "scrollbar-style"
  | "color-harmony"
  | "color-shades"
  | "color-tints"
  | "color-contrast"
  | "color-mix"
  | "color-blindness"
  | "color-temperature"
  | "gradient-palette";

interface Rgb {
  r: number;
  g: number;
  b: number;
}

function parseColor(input: string): Rgb {
  const value = input.trim();
  const hex = value.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hex) {
    const raw = hex[1].length === 3 ? [...hex[1]].map((char) => char + char).join("") : hex[1];
    return {
      r: Number.parseInt(raw.slice(0, 2), 16),
      g: Number.parseInt(raw.slice(2, 4), 16),
      b: Number.parseInt(raw.slice(4, 6), 16)
    };
  }
  const rgb = value.match(/^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})/i);
  if (rgb) return { r: Number(rgb[1]), g: Number(rgb[2]), b: Number(rgb[3]) };
  const hsl = value.match(/^hsla?\(\s*(-?\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)%\s*,\s*(\d+(?:\.\d+)?)%/i);
  if (hsl) return hslToRgb(Number(hsl[1]), Number(hsl[2]) / 100, Number(hsl[3]) / 100);
  throw new Error("Use a hex, RGB, or HSL color");
}

function clamp(value: number, min = 0, max = 255): number {
  return Math.min(max, Math.max(min, value));
}

function rgbToHex({ r, g, b }: Rgb): string {
  return `#${[r, g, b].map((value) => Math.round(clamp(value)).toString(16).padStart(2, "0")).join("")}`;
}

function rgbToHsl({ r, g, b }: Rgb): [number, number, number] {
  const red = r / 255, green = g / 255, blue = b / 255;
  const max = Math.max(red, green, blue), min = Math.min(red, green, blue);
  let hue = 0;
  const lightness = (max + min) / 2;
  const delta = max - min;
  const saturation = delta === 0 ? 0 : delta / (1 - Math.abs(2 * lightness - 1));
  if (delta) {
    if (max === red) hue = ((green - blue) / delta) % 6;
    else if (max === green) hue = (blue - red) / delta + 2;
    else hue = (red - green) / delta + 4;
    hue *= 60;
    if (hue < 0) hue += 360;
  }
  return [hue, saturation, lightness];
}

function hslToRgb(hue: number, saturation: number, lightness: number): Rgb {
  const h = ((hue % 360) + 360) % 360;
  const c = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = lightness - c / 2;
  const [r, g, b] =
    h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] :
    h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return { r: (r + m) * 255, g: (g + m) * 255, b: (b + m) * 255 };
}

function hslColor(hue: number, saturation: number, lightness: number): string {
  return rgbToHex(hslToRgb(hue, saturation, lightness));
}

function mixColor(a: Rgb, b: Rgb, amount: number): string {
  return rgbToHex({
    r: a.r + (b.r - a.r) * amount,
    g: a.g + (b.g - a.g) * amount,
    b: a.b + (b.b - a.b) * amount
  });
}

function luminance(color: Rgb): number {
  const channel = (value: number) => {
    const normalized = value / 255;
    return normalized <= 0.03928 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(color.r) + 0.7152 * channel(color.g) + 0.0722 * channel(color.b);
}

function contrastRatio(a: Rgb, b: Rgb): number {
  const first = luminance(a), second = luminance(b);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

function colorOutput(
  text: string,
  rows: { label: { en: string; zh: string }; value: string; mono?: boolean }[]
): ToolResult {
  return { ok: true, text, rows };
}

function kelvinToRgb(kelvin: number): Rgb {
  const temperature = clamp(kelvin, 1000, 40000) / 100;
  let red: number, green: number, blue: number;
  if (temperature <= 66) {
    red = 255;
    green = 99.4708025861 * Math.log(temperature) - 161.1195681661;
    blue = temperature <= 19 ? 0 : 138.5177312231 * Math.log(temperature - 10) - 305.0447927307;
  } else {
    red = 329.698727446 * (temperature - 60) ** -0.1332047592;
    green = 288.1221695283 * (temperature - 60) ** -0.0755148492;
    blue = 255;
  }
  return { r: clamp(red), g: clamp(green), b: clamp(blue) };
}

export function createCssRunner(operation: CssOperation) {
  return (values: Record<string, FieldValue>, locale: Locale = "en"): ToolResult => {
    try {
      const color1 = asText(values.color1 ?? values.color) || "#2563eb";
      const color2 = asText(values.color2) || "#7c3aed";
      const radius = asNumber(values.radius ?? 16);
      let text = "";
      if (operation === "gradient") {
        text = `background: linear-gradient(${asNumber(values.angle ?? 135) || 0}deg, ${color1}, ${color2});`;
      } else if (operation === "radial-gradient") {
        text = `background: radial-gradient(circle at ${asNumber(values.x ?? 50) || 0}% ${asNumber(values.y ?? 50) || 0}%, ${color1}, ${color2});`;
      } else if (operation === "conic-gradient") {
        text = `background: conic-gradient(from ${asNumber(values.angle ?? 0) || 0}deg, ${color1}, ${color2}, ${color1});`;
      } else if (operation === "box-shadow") {
        const shadowColor = parseColor(color1);
        const alpha = Math.max(0, Math.min(1, asNumber(values.opacity ?? 0.25)));
        text = `box-shadow: ${asBoolean(values.inset) ? "inset " : ""}${asNumber(values.x ?? 0) || 0}px ${asNumber(values.y ?? 8) || 0}px ${asNumber(values.blur ?? 24) || 0}px ${asNumber(values.spread ?? 0) || 0}px rgba(${Math.round(shadowColor.r)}, ${Math.round(shadowColor.g)}, ${Math.round(shadowColor.b)}, ${alpha});`;
      } else if (operation === "text-shadow") {
        text = `text-shadow: ${asNumber(values.x ?? 0) || 0}px ${asNumber(values.y ?? 2) || 0}px ${asNumber(values.blur ?? 4) || 0}px ${color1};`;
      } else if (operation === "border-radius") {
        text = `border-radius: ${asNumber(values.tl ?? 16) || 0}px ${asNumber(values.tr ?? 16) || 0}px ${asNumber(values.br ?? 16) || 0}px ${asNumber(values.bl ?? 16) || 0}px;`;
      } else if (operation === "transform") {
        text = `transform: translate(${asNumber(values.tx ?? 0) || 0}px, ${asNumber(values.ty ?? 0) || 0}px) rotate(${asNumber(values.rotate ?? 0) || 0}deg) scale(${asNumber(values.scale ?? 1) || 0}) skew(${asNumber(values.skewX ?? 0) || 0}deg, ${asNumber(values.skewY ?? 0) || 0}deg);`;
      } else if (operation === "transition") {
        text = `transition: ${asText(values.property) || "all"} ${asNumber(values.duration ?? 250) || 0}ms ${asText(values.easing) || "ease"} ${asNumber(values.delay ?? 0) || 0}ms;`;
      } else if (operation === "animation") {
        const name = asText(values.name) || "float";
        const duration = asNumber(values.duration ?? 1200) || 1200;
        const distance = asNumber(values.distance ?? 12) || 0;
        text = `.${name} {\n  animation: ${name} ${duration}ms ${asText(values.easing) || "ease-in-out"} infinite alternate;\n}\n\n@keyframes ${name} {\n  from { transform: translateY(0); }\n  to { transform: translateY(-${distance}px); }\n}`;
      } else if (operation === "filter") {
        text = `filter: blur(${asNumber(values.blur ?? 0) || 0}px) brightness(${asNumber(values.brightness ?? 100) || 0}%) contrast(${asNumber(values.contrast ?? 100) || 0}%) saturate(${asNumber(values.saturate ?? 100) || 0}%) grayscale(${asNumber(values.grayscale ?? 0) || 0}%) sepia(${asNumber(values.sepia ?? 0) || 0}%) hue-rotate(${asNumber(values.hue ?? 0) || 0}deg);`;
      } else if (operation === "clip-path-circle") {
        text = `clip-path: circle(${asNumber(values.radius ?? 50) || 0}% at ${asNumber(values.x ?? 50) || 0}% ${asNumber(values.y ?? 50) || 0}%);`;
      } else if (operation === "clip-path-polygon") {
        text = `clip-path: polygon(${asText(values.points) || "50% 0, 100% 100%, 0 100%"});`;
      } else if (operation === "flexbox") {
        text = `.container {\n  display: flex;\n  flex-direction: ${asText(values.direction) || "row"};\n  justify-content: ${asText(values.justify) || "space-between"};\n  align-items: ${asText(values.align) || "center"};\n  flex-wrap: ${asText(values.wrap) || "wrap"};\n  gap: ${asNumber(values.gap ?? 16) || 0}px;\n}`;
      } else if (operation === "grid") {
        text = `.grid {\n  display: grid;\n  grid-template-columns: ${asText(values.columns) || "repeat(auto-fit, minmax(180px, 1fr))"};\n  align-items: ${asText(values.align) || "stretch"};\n  gap: ${asNumber(values.gap ?? 16) || 0}px;\n}`;
      } else if (operation === "glassmorphism") {
        const base = parseColor(color1);
        text = `.glass {\n  background: rgba(${base.r}, ${base.g}, ${base.b}, ${asNumber(values.opacity ?? 0.18) || 0});\n  backdrop-filter: blur(${asNumber(values.blur ?? 16) || 0}px);\n  -webkit-backdrop-filter: blur(${asNumber(values.blur ?? 16) || 0}px);\n  border: 1px solid rgba(255, 255, 255, 0.35);\n  border-radius: ${radius || 0}px;\n  box-shadow: 0 8px 32px rgba(15, 23, 42, 0.18);\n}`;
      } else if (operation === "neumorphism") {
        const base = rgbToHex(parseColor(color1));
        const size = asNumber(values.size ?? 12) || 0;
        text = `.neumorphic {\n  background: ${base};\n  border-radius: ${radius || 0}px;\n  box-shadow: ${size}px ${size}px ${size * 2}px rgba(15, 23, 42, 0.18), -${size}px -${size}px ${size * 2}px rgba(255, 255, 255, 0.8);\n}`;
      } else if (operation === "button-style") {
        text = `.button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: ${asNumber(values.paddingY ?? 10) || 0}px ${asNumber(values.paddingX ?? 18) || 0}px;\n  color: ${asText(values.textColor) || "#ffffff"};\n  background: ${color1};\n  border: 0;\n  border-radius: ${radius || 0}px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.button:hover { filter: brightness(1.08); }`;
      } else if (operation === "card-style") {
        text = `.card {\n  padding: ${asNumber(values.padding ?? 24) || 0}px;\n  background: ${color1};\n  border-radius: ${radius || 0}px;\n  box-shadow: 0 ${asNumber(values.shadow ?? 12) || 0}px ${asNumber(values.shadow ?? 12) * 2 || 0}px rgba(15, 23, 42, 0.12);\n}`;
      } else if (operation === "badge-style") {
        text = `.badge {\n  display: inline-flex;\n  padding: ${asNumber(values.paddingY ?? 4) || 0}px ${asNumber(values.paddingX ?? 10) || 0}px;\n  color: ${color1};\n  background: ${color2};\n  border-radius: 999px;\n  font-size: ${asNumber(values.fontSize ?? 12) || 0}px;\n  font-weight: 700;\n}`;
      } else if (operation === "input-style") {
        text = `.input {\n  width: 100%;\n  padding: ${asNumber(values.padding ?? 12) || 0}px;\n  color: ${asText(values.textColor) || "#0f172a"};\n  background: ${color1};\n  border: 1px solid ${color2};\n  border-radius: ${radius || 0}px;\n  outline: none;\n}\n.input:focus { border-color: ${asText(values.focus) || "#2563eb"}; box-shadow: 0 0 0 3px color-mix(in srgb, ${asText(values.focus) || "#2563eb"} 20%, transparent); }`;
      } else if (operation === "tooltip-style") {
        text = `.tooltip {\n  position: relative;\n  display: inline-block;\n}\n.tooltip::after {\n  content: ${JSON.stringify(asText(values.tooltip) || "Tooltip")};\n  position: absolute;\n  left: 50%;\n  bottom: calc(100% + 8px);\n  transform: translateX(-50%);\n  padding: ${asNumber(values.padding ?? 8) || 0}px ${asNumber(values.padding ?? 8) * 1.25 || 0}px;\n  color: ${asText(values.textColor) || "#ffffff"};\n  background: ${color1};\n  border-radius: ${radius || 0}px;\n  white-space: nowrap;\n}`;
      } else if (operation === "spinner-style") {
        text = `.spinner {\n  width: ${asNumber(values.size ?? 40) || 0}px;\n  height: ${asNumber(values.size ?? 40) || 0}px;\n  border: ${asNumber(values.thickness ?? 4) || 0}px solid ${color2};\n  border-top-color: ${color1};\n  border-radius: 50%;\n  animation: spin ${asNumber(values.duration ?? 800) || 0}ms linear infinite;\n}\n@keyframes spin { to { transform: rotate(360deg); } }`;
      } else if (operation === "skeleton-style") {
        text = `.skeleton {\n  width: ${asNumber(values.width ?? 100) || 0}%;\n  height: ${asNumber(values.height ?? 16) || 0}px;\n  border-radius: ${radius || 0}px;\n  background: linear-gradient(90deg, ${color1} 25%, ${color2} 50%, ${color1} 75%);\n  background-size: 200% 100%;\n  animation: shimmer ${asNumber(values.duration ?? 1400) || 0}ms linear infinite;\n}\n@keyframes shimmer { to { background-position: -200% 0; } }`;
      } else if (operation === "ribbon-style") {
        text = `.ribbon {\n  display: inline-block;\n  padding: ${asNumber(values.padding ?? 8) || 0}px ${asNumber(values.padding ?? 8) * 2 || 0}px;\n  color: ${asText(values.textColor) || "#ffffff"};\n  background: ${color1};\n  clip-path: polygon(0 0, 100% 0, 92% 50%, 100% 100%, 0 100%, 8% 50%);\n}`;
      } else if (operation === "scrollbar-style") {
        text = `* { scrollbar-width: thin; scrollbar-color: ${color1} ${color2}; }\n::-webkit-scrollbar { width: ${asNumber(values.size ?? 10) || 0}px; }\n::-webkit-scrollbar-track { background: ${color2}; }\n::-webkit-scrollbar-thumb { background: ${color1}; border-radius: 999px; }`;
      } else if (operation === "color-harmony") {
        const base = parseColor(color1);
        const [hue, saturation, lightness] = rgbToHsl(base);
        const mode = asText(values.mode) || "complementary";
        const offsets = mode === "analogous" ? [-30, 0, 30, 60] : mode === "triadic" ? [0, 120, 240] : mode === "tetradic" ? [0, 90, 180, 270] : [0, 180];
        const colors = offsets.map((offset) => hslColor(hue + offset, saturation, lightness));
        text = colors.join("\n");
        return colorOutput(text, colors.map((color, index) => ({ label: { en: `Color ${index + 1}`, zh: `颜色 ${index + 1}` }, value: color })));
      } else if (operation === "color-shades" || operation === "color-tints" || operation === "gradient-palette") {
        const first = parseColor(color1), second = parseColor(color2);
        const count = Math.max(3, Math.min(20, Math.floor(asNumber(values.count) ?? 10)));
        const colors = operation === "gradient-palette"
          ? Array.from({ length: count }, (_, index) => mixColor(first, second, index / (count - 1)))
          : Array.from({ length: count }, (_, index) => {
              const [hue, saturation, lightness] = rgbToHsl(first);
              if (operation === "color-tints") {
                return hslColor(hue, saturation, Math.min(0.96, lightness + (index / (count - 1)) * (0.96 - lightness)));
              }
              return hslColor(hue, saturation, Math.max(0.04, lightness - (index / (count - 1)) * (lightness - 0.04)));
            });
        text = colors.join("\n");
        return colorOutput(text, colors.map((color, index) => ({ label: { en: `Step ${index + 1}`, zh: `色阶 ${index + 1}` }, value: color })));
      } else if (operation === "color-contrast") {
        const first = parseColor(color1), second = parseColor(color2);
        const ratio = contrastRatio(first, second);
        const grade = ratio >= 7 ? "AAA" : ratio >= 4.5 ? "AA" : ratio >= 3 ? "AA Large" : "Fail";
        text = `${ratio.toFixed(2)}:1 (${grade})`;
        return colorOutput(text, [
          { label: { en: "Contrast ratio", zh: "对比度" }, value: `${ratio.toFixed(2)}:1` },
          { label: { en: "WCAG level", zh: "WCAG 等级" }, value: grade }
        ]);
      } else if (operation === "color-mix") {
        const first = parseColor(color1), second = parseColor(color2);
        const amount = Math.max(0, Math.min(100, asNumber(values.amount ?? 50))) / 100;
        const mixed = mixColor(first, second, amount);
        text = mixed;
        return colorOutput(text, [
          { label: { en: "Mixed color", zh: "混合颜色" }, value: mixed },
          { label: { en: "RGB", zh: "RGB" }, value: (() => { const c = parseColor(mixed); return `${c.r}, ${c.g}, ${c.b}`; })() }
        ]);
      } else if (operation === "color-blindness") {
        const source = parseColor(color1);
        const mode = asText(values.mode) || "deuteranopia";
        const matrices: Record<string, number[][]> = {
          protanopia: [[0.567, 0.433, 0], [0.558, 0.442, 0], [0, 0.242, 0.758]],
          deuteranopia: [[0.625, 0.375, 0], [0.7, 0.3, 0], [0, 0.3, 0.7]],
          tritanopia: [[0.95, 0.05, 0], [0, 0.433, 0.567], [0, 0.475, 0.525]],
          achromatopsia: [[0.299, 0.587, 0.114], [0.299, 0.587, 0.114], [0.299, 0.587, 0.114]]
        };
        const matrix = matrices[mode] ?? matrices.deuteranopia;
        const simulated = rgbToHex({
          r: source.r * matrix[0][0] + source.g * matrix[0][1] + source.b * matrix[0][2],
          g: source.r * matrix[1][0] + source.g * matrix[1][1] + source.b * matrix[1][2],
          b: source.r * matrix[2][0] + source.g * matrix[2][1] + source.b * matrix[2][2]
        });
        text = simulated;
        return colorOutput(text, [
          { label: { en: "Original", zh: "原始颜色" }, value: rgbToHex(source) },
          { label: { en: "Simulated", zh: "模拟颜色" }, value: simulated }
        ]);
      } else if (operation === "color-temperature") {
        const kelvin = asNumber(values.kelvin ?? 6500);
        if (!Number.isFinite(kelvin)) throw new Error("Enter a Kelvin value");
        const color = rgbToHex(kelvinToRgb(kelvin));
        text = color;
        return colorOutput(text, [
          { label: { en: "Hex", zh: "Hex" }, value: color, mono: true },
          { label: { en: "Temperature", zh: "色温" }, value: `${Math.round(kelvin)} K`, mono: true }
        ]);
      } else {
        return fail("Unsupported CSS operation", "不支持的 CSS 操作");
      }
      return { ok: true, text };
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      return fail(message || "Unable to generate CSS", message ? `生成失败：${message}` : "无法生成 CSS");
    }
  };
}
