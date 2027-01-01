import { createCssRunner } from "../_shared/auto/css";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "color1",
    "kind": "color",
    "label": {
      "en": "Tint color",
      "zh": "底色"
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
    "defaultValue": 0.18,
    "min": 0,
    "max": 1,
    "step": 0.01
  },
  {
    "id": "blur",
    "kind": "number",
    "label": {
      "en": "Backdrop blur (px)",
      "zh": "背景模糊"
    },
    "defaultValue": 16,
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
    "defaultValue": 20,
    "min": 0,
    "max": 500,
    "step": 1
  }
];
const runner = createCssRunner("glassmorphism");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-glassmorphism-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
