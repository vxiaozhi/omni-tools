import { createImageSpec } from "../_shared/auto/image";
import type { FieldSpec, FieldValue, Locale } from "../_shared/auto/types";

const fieldSpecs: FieldSpec[] = [
  {
    "id": "text",
    "kind": "text",
    "label": {
      "en": "Watermark text",
      "zh": "水印文字"
    },
    "defaultValue": "OmniTools"
  },
  {
    "id": "size",
    "kind": "number",
    "label": {
      "en": "Font size (px)",
      "zh": "字号（px）"
    },
    "defaultValue": 28,
    "min": 8,
    "max": 300,
    "step": 1
  },
  {
    "id": "color",
    "kind": "color",
    "label": {
      "en": "Text color",
      "zh": "文字颜色"
    },
    "defaultValue": "#ffffff"
  },
  {
    "id": "opacity",
    "kind": "number",
    "label": {
      "en": "Opacity",
      "zh": "透明度"
    },
    "defaultValue": 0.65,
    "min": 0.05,
    "max": 1,
    "step": 0.05
  }
];
export const spec = createImageSpec("watermark-text", fieldSpecs);
export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
