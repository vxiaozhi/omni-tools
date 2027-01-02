import { createCssRunner } from "../_shared/auto/css";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "radius",
    "kind": "number",
    "label": {
      "en": "Radius (%)",
      "zh": "半径（%）"
    },
    "defaultValue": 50,
    "min": 0,
    "max": 100,
    "step": 1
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
const runner = createCssRunner("clip-path-circle");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-circle-clip-path-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
