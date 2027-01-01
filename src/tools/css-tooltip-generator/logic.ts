import { createCssRunner } from "../_shared/auto/css";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "tooltip",
    "kind": "text",
    "label": {
      "en": "Tooltip text",
      "zh": "提示文本"
    },
    "defaultValue": "Copy"
  },
  {
    "id": "color1",
    "kind": "color",
    "label": {
      "en": "Background",
      "zh": "背景色"
    },
    "defaultValue": "#0f172a"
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
    "id": "padding",
    "kind": "number",
    "label": {
      "en": "Padding (px)",
      "zh": "内边距"
    },
    "defaultValue": 8,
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
    "defaultValue": 8,
    "min": 0,
    "max": 200,
    "step": 1
  }
];
const runner = createCssRunner("tooltip-style");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-css-tooltip-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
