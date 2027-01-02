import { createCssRunner } from "../_shared/auto/css";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "color1",
    "kind": "color",
    "label": {
      "en": "Text color",
      "zh": "文字颜色"
    },
    "defaultValue": "#1d4ed8"
  },
  {
    "id": "color2",
    "kind": "color",
    "label": {
      "en": "Background",
      "zh": "背景色"
    },
    "defaultValue": "#dbeafe"
  },
  {
    "id": "paddingY",
    "kind": "number",
    "label": {
      "en": "Vertical padding",
      "zh": "垂直内边距"
    },
    "defaultValue": 4,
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
    "defaultValue": 10,
    "min": 0,
    "max": 100,
    "step": 1
  },
  {
    "id": "fontSize",
    "kind": "number",
    "label": {
      "en": "Font size",
      "zh": "字号"
    },
    "defaultValue": 12,
    "min": 6,
    "max": 72,
    "step": 1
  }
];
const runner = createCssRunner("badge-style");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-css-badge-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
