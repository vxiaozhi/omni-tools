import { asNumber, asText, fail, formatNumber, ok } from "./helpers";
import type { FieldSpec, FieldValue, Locale, ToolResult } from "./types";

export type ImageOperation =
  | "resize-width"
  | "resize-height"
  | "resize-percent"
  | "thumbnail"
  | "compress"
  | "format-convert"
  | "crop"
  | "rotate"
  | "flip-horizontal"
  | "flip-vertical"
  | "grayscale"
  | "sepia"
  | "invert"
  | "brightness"
  | "contrast"
  | "saturation"
  | "hue-rotate"
  | "blur"
  | "pixelate"
  | "rounded-corners"
  | "watermark-text"
  | "border"
  | "background-fill"
  | "duotone"
  | "vignette"
  | "mirror"
  | "ascii-art"
  | "palette-extract"
  | "favicon"
  | "base64-data-url"
  | "metadata";

export interface ImageSpec {
  operation: ImageOperation;
  fields: FieldSpec[];
  run: (values: Record<string, FieldValue>, locale?: Locale) => ToolResult;
  process: (
    input: { base64: string; mimeType: string; name: string },
    values: Record<string, FieldValue>,
    locale: Locale
  ) => Promise<ToolResult>;
}

function validateValues(fields: FieldSpec[], values: Record<string, FieldValue>): string | null {
  for (const field of fields) {
    if (field.kind !== "number") continue;
    const value = asNumber(values[field.id]);
    if (!Number.isFinite(value)) return `${field.label.en} must be numeric`;
    if (field.min !== undefined && value < field.min) return `${field.label.en} must be at least ${field.min}`;
    if (field.max !== undefined && value > field.max) return `${field.label.en} must be at most ${field.max}`;
  }
  return null;
}

function loadImage(dataUrl: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Unable to decode this image"));
    image.src = dataUrl;
  });
}

function createCanvas(width: number, height: number): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  return canvas;
}

function parseHex(value: string): [number, number, number] {
  const match = value.match(/^#?([0-9a-f]{6})$/i);
  if (!match) return [37, 99, 235];
  return [
    Number.parseInt(match[1].slice(0, 2), 16),
    Number.parseInt(match[1].slice(2, 4), 16),
    Number.parseInt(match[1].slice(4, 6), 16)
  ];
}

function mimeFromSelection(value: string): { mimeType: string; extension: string } {
  if (value === "image/webp") return { mimeType: "image/webp", extension: "webp" };
  if (value === "image/png") return { mimeType: "image/png", extension: "png" };
  return { mimeType: "image/jpeg", extension: "jpg" };
}

function targetDimensions(
  operation: ImageOperation,
  values: Record<string, FieldValue>,
  width: number,
  height: number
): { width: number; height: number } {
  if (operation === "resize-width") {
    const target = Math.max(1, Math.round(asNumber(values.width) || width));
    return { width: target, height: Math.max(1, Math.round(height * (target / width))) };
  }
  if (operation === "resize-height") {
    const target = Math.max(1, Math.round(asNumber(values.height) || height));
    return { width: Math.max(1, Math.round(width * (target / height))), height: target };
  }
  if (operation === "resize-percent") {
    const scale = Math.max(1, asNumber(values.percent) || 100) / 100;
    return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) };
  }
  if (operation === "thumbnail") {
    const max = Math.max(16, Math.round(asNumber(values.max) || 256));
    const scale = Math.min(1, max / Math.max(width, height));
    return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) };
  }
  if (operation === "favicon") {
    const size = Math.max(16, Math.min(512, Math.round(asNumber(values.size) || 64)));
    return { width: size, height: size };
  }
  if (operation === "crop") {
    return {
      width: Math.max(1, Math.round(asNumber(values.width) || width)),
      height: Math.max(1, Math.round(asNumber(values.height) || height))
    };
  }
  if (operation === "rotate") {
    const angle = ((Math.round((asNumber(values.angle) || 90) / 90) * 90) % 360 + 360) % 360;
    return angle === 90 || angle === 270 ? { width: height, height: width } : { width, height };
  }
  if (operation === "mirror") return { width: width * 2, height };
  if (operation === "border") {
    const size = Math.max(0, Math.round(asNumber(values.size) || 12));
    return { width: width + size * 2, height: height + size * 2 };
  }
  return { width, height };
}

function outputMime(operation: ImageOperation, values: Record<string, FieldValue>, source: string): { mimeType: string; extension: string; quality: number } {
  if (operation === "compress") {
    const target = mimeFromSelection(asText(values.format) || "image/jpeg");
    return { ...target, quality: Math.max(0.05, Math.min(1, asNumber(values.quality) || 80) / 100) };
  }
  if (operation === "format-convert") {
    return { ...mimeFromSelection(asText(values.format) || "image/png"), quality: 1 };
  }
  if (operation === "favicon") return { mimeType: "image/png", extension: "png", quality: 1 };
  if (source === "image/jpeg") return { mimeType: "image/jpeg", extension: "jpg", quality: 0.92 };
  if (source === "image/webp") return { mimeType: "image/webp", extension: "webp", quality: 0.92 };
  return { mimeType: "image/png", extension: "png", quality: 1 };
}

export function createImageSpec(operation: ImageOperation, fields: FieldSpec[] = []): ImageSpec {
  const run = (values: Record<string, FieldValue>, locale: Locale = "en"): ToolResult => {
    const issue = validateValues(fields, values);
    if (issue) return fail(issue, `参数无效：${issue}`);
    return ok(
      fields
        .filter((field) => field.kind !== "textarea")
        .slice(0, 6)
        .map((field) => ({
          label: field.label,
          value: String(values[field.id] ?? field.defaultValue),
          mono: field.kind === "number"
        })),
      {
        notice: {
          en: "Choose an image to apply these settings.",
          zh: "选择图片后将应用这些设置。"
        }
      }
    );
  };

  const process: ImageSpec["process"] = async (input, values, locale) => {
    const issue = validateValues(fields, values);
    if (issue) return fail(issue, `参数无效：${issue}`);
    const dataUrl = `data:${input.mimeType};base64,${input.base64}`;
    const image = await loadImage(dataUrl);
    const sourceWidth = image.naturalWidth;
    const sourceHeight = image.naturalHeight;
    const sourceBytes = Math.floor((input.base64.length * 3) / 4);

    if (operation === "metadata") {
      return ok([
        { label: { en: "Width", zh: "宽度" }, value: `${sourceWidth} px`, mono: true },
        { label: { en: "Height", zh: "高度" }, value: `${sourceHeight} px`, mono: true },
        { label: { en: "Aspect ratio", zh: "宽高比" }, value: formatNumber(sourceWidth / sourceHeight, locale, 3), mono: true },
        { label: { en: "MIME type", zh: "MIME 类型" }, value: input.mimeType, mono: true },
        { label: { en: "Estimated bytes", zh: "估算字节" }, value: String(sourceBytes), mono: true }
      ]);
    }

    if (operation === "base64-data-url") {
      return { ok: true, text: dataUrl };
    }

    if (operation === "ascii-art") {
      const width = Math.max(20, Math.min(240, Math.round(asNumber(values.width) || 100)));
      const height = Math.max(1, Math.round(sourceHeight * (width / sourceWidth) * 0.48));
      const canvas = createCanvas(width, height);
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context) throw new Error("Canvas is unavailable");
      context.drawImage(image, 0, 0, width, height);
      const pixels = context.getImageData(0, 0, width, height).data;
      const ramp = asText(values.ramp) || "@%#*+=-:. ";
      const lines: string[] = [];
      for (let y = 0; y < height; y++) {
        let line = "";
        for (let x = 0; x < width; x++) {
          const offset = (y * width + x) * 4;
          const luminance = (pixels[offset] * 0.299 + pixels[offset + 1] * 0.587 + pixels[offset + 2] * 0.114) / 255;
          line += ramp[Math.min(ramp.length - 1, Math.floor(luminance * ramp.length))];
        }
        lines.push(line);
      }
      return { ok: true, text: lines.join("\n") };
    }

    if (operation === "palette-extract") {
      const count = Math.max(3, Math.min(16, Math.round(asNumber(values.count) || 6)));
      const size = 120;
      const canvas = createCanvas(size, size);
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context) throw new Error("Canvas is unavailable");
      context.drawImage(image, 0, 0, size, size);
      const data = context.getImageData(0, 0, size, size).data;
      const buckets = new Map<string, [number, number, number, number]>();
      for (let index = 0; index < data.length; index += 16) {
        const r = Math.round(data[index] / 16) * 16;
        const g = Math.round(data[index + 1] / 16) * 16;
        const b = Math.round(data[index + 2] / 16) * 16;
        const key = `${r},${g},${b}`;
        const existing = buckets.get(key) ?? [0, 0, 0, 0];
        buckets.set(key, [existing[0] + r, existing[1] + g, existing[2] + b, existing[3] + 1]);
      }
      const colors = [...buckets.values()]
        .sort((a, b) => b[3] - a[3])
        .slice(0, count)
        .map(([r, g, b, n]) => `#${[r / n, g / n, b / n].map((channel) => Math.round(channel).toString(16).padStart(2, "0")).join("")}`);
      return ok(
        colors.map((color, index) => ({
          label: { en: `Color ${index + 1}`, zh: `颜色 ${index + 1}` },
          value: color,
          mono: true
        })),
        { text: colors.join("\n") }
      );
    }

    const dims = targetDimensions(operation, values, sourceWidth, sourceHeight);
    const canvas = createCanvas(dims.width, dims.height);
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Canvas is unavailable");
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";

    if (operation === "background-fill") {
      context.fillStyle = asText(values.color) || "#ffffff";
      context.fillRect(0, 0, canvas.width, canvas.height);
    }

    const filterMap: Partial<Record<ImageOperation, string>> = {
      // Keep zero-valued controls exact instead of falling back through `||`.
      grayscale: "grayscale(100%)",
      sepia: "sepia(100%)",
      invert: "invert(100%)",
      brightness: `brightness(${Math.max(0, Number.isFinite(asNumber(values.amount)) ? asNumber(values.amount) : 100)}%)`,
      contrast: `contrast(${Math.max(0, Number.isFinite(asNumber(values.amount)) ? asNumber(values.amount) : 120)}%)`,
      saturation: `saturate(${Math.max(0, Number.isFinite(asNumber(values.amount)) ? asNumber(values.amount) : 150)}%)`,
      "hue-rotate": `hue-rotate(${Number.isFinite(asNumber(values.degrees)) ? asNumber(values.degrees) : 90}deg)`,
      blur: `blur(${Math.max(0, Math.min(50, Number.isFinite(asNumber(values.radius)) ? asNumber(values.radius) : 4))}px)`
    };
    if (filterMap[operation]) context.filter = filterMap[operation]!;

    if (operation === "crop") {
      const x = Math.max(0, Math.min(sourceWidth - 1, asNumber(values.x) || 0));
      const y = Math.max(0, Math.min(sourceHeight - 1, asNumber(values.y) || 0));
      const width = Math.min(canvas.width, sourceWidth - x);
      const height = Math.min(canvas.height, sourceHeight - y);
      canvas.width = Math.max(1, Math.round(width));
      canvas.height = Math.max(1, Math.round(height));
      context.drawImage(image, x, y, width, height, 0, 0, canvas.width, canvas.height);
    } else if (operation === "rotate") {
      const angle = ((Math.round((asNumber(values.angle) || 90) / 90) * 90) % 360 + 360) % 360;
      context.translate(canvas.width / 2, canvas.height / 2);
      context.rotate((angle * Math.PI) / 180);
      context.drawImage(image, -sourceWidth / 2, -sourceHeight / 2);
    } else if (operation === "flip-horizontal") {
      context.translate(canvas.width, 0);
      context.scale(-1, 1);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
    } else if (operation === "flip-vertical") {
      context.translate(0, canvas.height);
      context.scale(1, -1);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
    } else if (operation === "mirror") {
      context.drawImage(image, 0, 0, sourceWidth, sourceHeight);
      context.save();
      context.translate(sourceWidth * 2, 0);
      context.scale(-1, 1);
      context.drawImage(image, 0, 0, sourceWidth, sourceHeight);
      context.restore();
    } else if (operation === "favicon") {
      const side = Math.min(sourceWidth, sourceHeight);
      context.drawImage(image, (sourceWidth - side) / 2, (sourceHeight - side) / 2, side, side, 0, 0, canvas.width, canvas.height);
    } else if (operation === "rounded-corners") {
      const radius = Math.max(0, Math.min(Math.min(canvas.width, canvas.height) / 2, asNumber(values.radius) || 24));
      context.beginPath();
      context.roundRect(0, 0, canvas.width, canvas.height, radius);
      context.clip();
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
    } else if (operation === "border") {
      const size = Math.max(0, Math.round(asNumber(values.size) || 12));
      context.fillStyle = asText(values.color) || "#ffffff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, size, size, sourceWidth, sourceHeight);
    } else if (operation === "pixelate") {
      const pixels = Math.max(2, Math.min(200, Math.round(asNumber(values.size) || 12)));
      const tiny = createCanvas(Math.max(1, canvas.width / pixels), Math.max(1, canvas.height / pixels));
      const tinyContext = tiny.getContext("2d");
      if (!tinyContext) throw new Error("Canvas is unavailable");
      tinyContext.drawImage(image, 0, 0, tiny.width, tiny.height);
      context.imageSmoothingEnabled = false;
      context.drawImage(tiny, 0, 0, canvas.width, canvas.height);
    } else {
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
    }
    context.filter = "none";

    if (operation === "duotone") {
      const dark = parseHex(asText(values.dark) || "#0f172a");
      const light = parseHex(asText(values.light) || "#f8fafc");
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
      for (let index = 0; index < pixels.data.length; index += 4) {
        const luminance = (pixels.data[index] * 0.299 + pixels.data[index + 1] * 0.587 + pixels.data[index + 2] * 0.114) / 255;
        pixels.data[index] = dark[0] + (light[0] - dark[0]) * luminance;
        pixels.data[index + 1] = dark[1] + (light[1] - dark[1]) * luminance;
        pixels.data[index + 2] = dark[2] + (light[2] - dark[2]) * luminance;
      }
      context.putImageData(pixels, 0, 0);
    }

    if (operation === "vignette") {
      const strength = Math.max(0, Math.min(1, asNumber(values.strength) || 0.55));
      const gradient = context.createRadialGradient(
        canvas.width / 2, canvas.height / 2, Math.min(canvas.width, canvas.height) * 0.2,
        canvas.width / 2, canvas.height / 2, Math.max(canvas.width, canvas.height) * 0.75
      );
      gradient.addColorStop(0, "rgba(0,0,0,0)");
      gradient.addColorStop(1, `rgba(0,0,0,${strength})`);
      context.fillStyle = gradient;
      context.fillRect(0, 0, canvas.width, canvas.height);
    }

    if (operation === "watermark-text") {
      const label = asText(values.text) || "OmniTools";
      const size = Math.max(8, Math.min(canvas.height, asNumber(values.size) || 28));
      context.fillStyle = asText(values.color) || "#ffffff";
      context.globalAlpha = Math.max(0.05, Math.min(1, asNumber(values.opacity) || 0.65));
      context.font = `600 ${size}px sans-serif`;
      context.textAlign = "right";
      context.textBaseline = "bottom";
      const padding = Math.max(8, size * 0.4);
      context.fillText(label, canvas.width - padding, canvas.height - padding);
      context.globalAlpha = 1;
    }

    const target = outputMime(operation, values, input.mimeType);
    if (target.mimeType === "image/jpeg") {
      const flattened = createCanvas(canvas.width, canvas.height);
      const flatContext = flattened.getContext("2d");
      if (!flatContext) throw new Error("Canvas is unavailable");
      flatContext.fillStyle = asText(values.background) || "#ffffff";
      flatContext.fillRect(0, 0, flattened.width, flattened.height);
      flatContext.drawImage(canvas, 0, 0);
      const output = flattened.toDataURL(target.mimeType, target.quality);
      return {
        ok: true,
        image: {
          src: output,
          base64: output.split(",")[1],
          filename: `omnitools-${operation}.${target.extension}`,
          mimeType: target.mimeType
        },
        rows: [{ label: { en: "Output size", zh: "输出尺寸" }, value: `${flattened.width} × ${flattened.height} px`, mono: true }]
      };
    }
    const output = canvas.toDataURL(target.mimeType, target.quality);
    return {
      ok: true,
      image: {
        src: output,
        base64: output.split(",")[1],
        filename: `omnitools-${operation}.${target.extension}`,
        mimeType: target.mimeType
      },
      rows: [{ label: { en: "Output size", zh: "输出尺寸" }, value: `${canvas.width} × ${canvas.height} px`, mono: true }]
    };
  };

  return { operation, fields, run, process };
}
