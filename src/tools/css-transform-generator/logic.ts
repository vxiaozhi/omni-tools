import { createCssRunner } from "../_shared/auto/css";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "tx",
    "kind": "number",
    "label": {
      "en": "Translate X (px)",
      "zh": "X 位移（px）"
    },
    "defaultValue": 0,
    "min": -1000,
    "max": 1000,
    "step": 1
  },
  {
    "id": "ty",
    "kind": "number",
    "label": {
      "en": "Translate Y (px)",
      "zh": "Y 位移（px）"
    },
    "defaultValue": 0,
    "min": -1000,
    "max": 1000,
    "step": 1
  },
  {
    "id": "rotate",
    "kind": "number",
    "label": {
      "en": "Rotate (degrees)",
      "zh": "旋转角度"
    },
    "defaultValue": 0,
    "min": -3600,
    "max": 3600,
    "step": 1
  },
  {
    "id": "scale",
    "kind": "number",
    "label": {
      "en": "Scale",
      "zh": "缩放"
    },
    "defaultValue": 1,
    "min": 0.01,
    "max": 100,
    "step": 0.01
  },
  {
    "id": "skewX",
    "kind": "number",
    "label": {
      "en": "Skew X (degrees)",
      "zh": "X 倾斜"
    },
    "defaultValue": 0,
    "min": -180,
    "max": 180,
    "step": 1
  },
  {
    "id": "skewY",
    "kind": "number",
    "label": {
      "en": "Skew Y (degrees)",
      "zh": "Y 倾斜"
    },
    "defaultValue": 0,
    "min": -180,
    "max": 180,
    "step": 1
  }
];
const runner = createCssRunner("transform");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-css-transform-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
