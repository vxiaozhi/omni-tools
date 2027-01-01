import { createCssRunner } from "../_shared/auto/css";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "tl",
    "kind": "number",
    "label": {
      "en": "Top left",
      "zh": "左上"
    },
    "defaultValue": 18,
    "min": 0,
    "max": 500,
    "step": 1
  },
  {
    "id": "tr",
    "kind": "number",
    "label": {
      "en": "Top right",
      "zh": "右上"
    },
    "defaultValue": 18,
    "min": 0,
    "max": 500,
    "step": 1
  },
  {
    "id": "br",
    "kind": "number",
    "label": {
      "en": "Bottom right",
      "zh": "右下"
    },
    "defaultValue": 18,
    "min": 0,
    "max": 500,
    "step": 1
  },
  {
    "id": "bl",
    "kind": "number",
    "label": {
      "en": "Bottom left",
      "zh": "左下"
    },
    "defaultValue": 18,
    "min": 0,
    "max": 500,
    "step": 1
  }
];
const runner = createCssRunner("border-radius");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-border-radius-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
