import { createCssRunner } from "../_shared/auto/css";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "color1",
    "kind": "color",
    "label": {
      "en": "Start color",
      "zh": "起始颜色"
    },
    "defaultValue": "#2563eb"
  },
  {
    "id": "color2",
    "kind": "color",
    "label": {
      "en": "End color",
      "zh": "结束颜色"
    },
    "defaultValue": "#f43f5e"
  },
  {
    "id": "count",
    "kind": "number",
    "label": {
      "en": "Colors",
      "zh": "颜色数量"
    },
    "defaultValue": 7,
    "min": 3,
    "max": 20,
    "step": 1
  }
];
const runner = createCssRunner("gradient-palette");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-gradient-palette-extractor.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
