import { createCssRunner } from "../_shared/auto/css";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "color1",
    "kind": "color",
    "label": {
      "en": "Active color",
      "zh": "活动颜色"
    },
    "defaultValue": "#2563eb"
  },
  {
    "id": "color2",
    "kind": "color",
    "label": {
      "en": "Track color",
      "zh": "轨道颜色"
    },
    "defaultValue": "#dbeafe"
  },
  {
    "id": "size",
    "kind": "number",
    "label": {
      "en": "Size (px)",
      "zh": "尺寸"
    },
    "defaultValue": 40,
    "min": 8,
    "max": 500,
    "step": 1
  },
  {
    "id": "thickness",
    "kind": "number",
    "label": {
      "en": "Thickness (px)",
      "zh": "粗细"
    },
    "defaultValue": 4,
    "min": 1,
    "max": 50,
    "step": 1
  },
  {
    "id": "duration",
    "kind": "number",
    "label": {
      "en": "Duration (ms)",
      "zh": "时长"
    },
    "defaultValue": 800,
    "min": 100,
    "max": 10000,
    "step": 1
  }
];
const runner = createCssRunner("spinner-style");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-css-spinner-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
