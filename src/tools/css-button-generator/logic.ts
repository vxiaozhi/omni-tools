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
    "defaultValue": "#2563eb"
  },
  {
    "id": "textColor",
    "kind": "color",
    "label": {
      "en": "Text color",
      "zh": "文字颜色"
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
    "defaultValue": 12,
    "min": 0,
    "max": 500,
    "step": 1
  },
  {
    "id": "paddingY",
    "kind": "number",
    "label": {
      "en": "Vertical padding",
      "zh": "垂直内边距"
    },
    "defaultValue": 10,
    "min": 0,
    "max": 100,
    "step": 1
  },
  {
    "id": "paddingX",
    "kind": "number",
    "label": {
      "en": "Horizontal padding",
      "zh": "水平内边距"
    },
    "defaultValue": 18,
    "min": 0,
    "max": 200,
    "step": 1
  }
];
const runner = createCssRunner("button-style");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-css-button-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
