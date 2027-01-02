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
    "id": "radius",
    "kind": "number",
    "label": {
      "en": "Radius (px)",
      "zh": "圆角"
    },
    "defaultValue": 20,
    "min": 0,
    "max": 500,
    "step": 1
  },
  {
    "id": "padding",
    "kind": "number",
    "label": {
      "en": "Padding (px)",
      "zh": "内边距"
    },
    "defaultValue": 24,
    "min": 0,
    "max": 200,
    "step": 1
  },
  {
    "id": "shadow",
    "kind": "number",
    "label": {
      "en": "Shadow size (px)",
      "zh": "阴影尺寸"
    },
    "defaultValue": 12,
    "min": 0,
    "max": 100,
    "step": 1
  }
];
const runner = createCssRunner("card-style");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-css-card-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
