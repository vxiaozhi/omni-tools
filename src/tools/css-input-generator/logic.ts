import { createCssRunner } from "../_shared/auto/css";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "color1",
    "kind": "color",
    "label": {
      "en": "Background",
      "zh": "背景色"
    },
    "defaultValue": "#ffffff"
  },
  {
    "id": "color2",
    "kind": "color",
    "label": {
      "en": "Border color",
      "zh": "边框颜色"
    },
    "defaultValue": "#cbd5e1"
  },
  {
    "id": "textColor",
    "kind": "color",
    "label": {
      "en": "Text color",
      "zh": "文字颜色"
    },
    "defaultValue": "#0f172a"
  },
  {
    "id": "focus",
    "kind": "color",
    "label": {
      "en": "Focus color",
      "zh": "聚焦颜色"
    },
    "defaultValue": "#2563eb"
  },
  {
    "id": "padding",
    "kind": "number",
    "label": {
      "en": "Padding (px)",
      "zh": "内边距"
    },
    "defaultValue": 12,
    "min": 0,
    "max": 100,
    "step": 1
  },
  {
    "id": "radius",
    "kind": "number",
    "label": {
      "en": "Radius (px)",
      "zh": "圆角"
    },
    "defaultValue": 12,
    "min": 0,
    "max": 500,
    "step": 1
  }
];
const runner = createCssRunner("input-style");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-css-input-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
