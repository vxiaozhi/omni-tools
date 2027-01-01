import { createCssRunner } from "../_shared/auto/css";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "x",
    "kind": "number",
    "label": {
      "en": "Offset X",
      "zh": "水平偏移"
    },
    "defaultValue": 0,
    "min": -100,
    "max": 100,
    "step": 1
  },
  {
    "id": "y",
    "kind": "number",
    "label": {
      "en": "Offset Y",
      "zh": "垂直偏移"
    },
    "defaultValue": 2,
    "min": -100,
    "max": 100,
    "step": 1
  },
  {
    "id": "blur",
    "kind": "number",
    "label": {
      "en": "Blur",
      "zh": "模糊"
    },
    "defaultValue": 4,
    "min": 0,
    "max": 100,
    "step": 1
  },
  {
    "id": "color1",
    "kind": "color",
    "label": {
      "en": "Shadow color",
      "zh": "阴影颜色"
    },
    "defaultValue": "#0f172a"
  }
];
const runner = createCssRunner("text-shadow");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-text-shadow-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
