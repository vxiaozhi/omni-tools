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
    "min": -200,
    "max": 200,
    "step": 1
  },
  {
    "id": "y",
    "kind": "number",
    "label": {
      "en": "Offset Y",
      "zh": "垂直偏移"
    },
    "defaultValue": 12,
    "min": -200,
    "max": 200,
    "step": 1
  },
  {
    "id": "blur",
    "kind": "number",
    "label": {
      "en": "Blur",
      "zh": "模糊"
    },
    "defaultValue": 32,
    "min": 0,
    "max": 400,
    "step": 1
  },
  {
    "id": "spread",
    "kind": "number",
    "label": {
      "en": "Spread",
      "zh": "扩散"
    },
    "defaultValue": -8,
    "min": -200,
    "max": 200,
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
  },
  {
    "id": "opacity",
    "kind": "number",
    "label": {
      "en": "Opacity",
      "zh": "透明度"
    },
    "defaultValue": 0.18,
    "min": 0,
    "max": 1,
    "step": 0.01
  },
  {
    "id": "inset",
    "kind": "checkbox",
    "label": {
      "en": "Inset shadow",
      "zh": "内阴影"
    },
    "defaultValue": false
  }
];
const runner = createCssRunner("box-shadow");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-box-shadow-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
