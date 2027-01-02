import { createCssRunner } from "../_shared/auto/css";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "blur",
    "kind": "number",
    "label": {
      "en": "Blur (px)",
      "zh": "模糊"
    },
    "defaultValue": 0,
    "min": 0,
    "max": 100,
    "step": 0.5
  },
  {
    "id": "brightness",
    "kind": "number",
    "label": {
      "en": "Brightness (%)",
      "zh": "亮度（%）"
    },
    "defaultValue": 100,
    "min": 0,
    "max": 300,
    "step": 1
  },
  {
    "id": "contrast",
    "kind": "number",
    "label": {
      "en": "Contrast (%)",
      "zh": "对比度（%）"
    },
    "defaultValue": 100,
    "min": 0,
    "max": 300,
    "step": 1
  },
  {
    "id": "saturate",
    "kind": "number",
    "label": {
      "en": "Saturation (%)",
      "zh": "饱和度（%）"
    },
    "defaultValue": 100,
    "min": 0,
    "max": 500,
    "step": 1
  },
  {
    "id": "grayscale",
    "kind": "number",
    "label": {
      "en": "Grayscale (%)",
      "zh": "灰度（%）"
    },
    "defaultValue": 0,
    "min": 0,
    "max": 100,
    "step": 1
  },
  {
    "id": "sepia",
    "kind": "number",
    "label": {
      "en": "Sepia (%)",
      "zh": "褐色（%）"
    },
    "defaultValue": 0,
    "min": 0,
    "max": 100,
    "step": 1
  },
  {
    "id": "hue",
    "kind": "number",
    "label": {
      "en": "Hue rotate (degrees)",
      "zh": "色相旋转"
    },
    "defaultValue": 0,
    "min": -360,
    "max": 360,
    "step": 1
  }
];
const runner = createCssRunner("filter");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-css-filter-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
