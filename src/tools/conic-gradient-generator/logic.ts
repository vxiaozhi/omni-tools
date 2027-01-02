import { createCssRunner } from "../_shared/auto/css";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "color1",
    "kind": "color",
    "label": {
      "en": "Primary color",
      "zh": "主色"
    },
    "defaultValue": "#0ea5e9"
  },
  {
    "id": "color2",
    "kind": "color",
    "label": {
      "en": "Secondary color",
      "zh": "辅色"
    },
    "defaultValue": "#f43f5e"
  },
  {
    "id": "angle",
    "kind": "number",
    "label": {
      "en": "Start angle",
      "zh": "起始角度"
    },
    "defaultValue": 0,
    "min": -360,
    "max": 360,
    "step": 1
  }
];
const runner = createCssRunner("conic-gradient");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-conic-gradient-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
