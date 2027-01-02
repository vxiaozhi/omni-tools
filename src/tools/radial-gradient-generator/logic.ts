import { createCssRunner } from "../_shared/auto/css";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "color1",
    "kind": "color",
    "label": {
      "en": "Center color",
      "zh": "中心颜色"
    },
    "defaultValue": "#f97316"
  },
  {
    "id": "color2",
    "kind": "color",
    "label": {
      "en": "Edge color",
      "zh": "边缘颜色"
    },
    "defaultValue": "#7c2d12"
  },
  {
    "id": "x",
    "kind": "number",
    "label": {
      "en": "Center X (%)",
      "zh": "中心 X（%）"
    },
    "defaultValue": 50,
    "min": 0,
    "max": 100,
    "step": 1
  },
  {
    "id": "y",
    "kind": "number",
    "label": {
      "en": "Center Y (%)",
      "zh": "中心 Y（%）"
    },
    "defaultValue": 50,
    "min": 0,
    "max": 100,
    "step": 1
  }
];
const runner = createCssRunner("radial-gradient");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-radial-gradient-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
