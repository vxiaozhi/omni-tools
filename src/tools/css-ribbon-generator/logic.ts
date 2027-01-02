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
    "defaultValue": "#f43f5e"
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
  }
];
const runner = createCssRunner("ribbon-style");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-css-ribbon-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
