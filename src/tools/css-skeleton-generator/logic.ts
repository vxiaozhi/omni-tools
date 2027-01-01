import { createCssRunner } from "../_shared/auto/css";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "color1",
    "kind": "color",
    "label": {
      "en": "Base color",
      "zh": "基础颜色"
    },
    "defaultValue": "#e2e8f0"
  },
  {
    "id": "color2",
    "kind": "color",
    "label": {
      "en": "Highlight color",
      "zh": "高光颜色"
    },
    "defaultValue": "#f8fafc"
  },
  {
    "id": "width",
    "kind": "number",
    "label": {
      "en": "Width (%)",
      "zh": "宽度（%）"
    },
    "defaultValue": 100,
    "min": 1,
    "max": 100,
    "step": 1
  },
  {
    "id": "height",
    "kind": "number",
    "label": {
      "en": "Height (px)",
      "zh": "高度"
    },
    "defaultValue": 16,
    "min": 1,
    "max": 500,
    "step": 1
  },
  {
    "id": "radius",
    "kind": "number",
    "label": {
      "en": "Radius (px)",
      "zh": "圆角"
    },
    "defaultValue": 8,
    "min": 0,
    "max": 500,
    "step": 1
  },
  {
    "id": "duration",
    "kind": "number",
    "label": {
      "en": "Duration (ms)",
      "zh": "时长"
    },
    "defaultValue": 1400,
    "min": 100,
    "max": 10000,
    "step": 1
  }
];
const runner = createCssRunner("skeleton-style");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-css-skeleton-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
