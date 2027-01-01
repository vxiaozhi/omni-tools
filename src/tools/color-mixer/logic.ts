import { createCssRunner } from "../_shared/auto/css";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "color1",
    "kind": "color",
    "label": {
      "en": "First color",
      "zh": "颜色一"
    },
    "defaultValue": "#2563eb"
  },
  {
    "id": "color2",
    "kind": "color",
    "label": {
      "en": "Second color",
      "zh": "颜色二"
    },
    "defaultValue": "#f97316"
  },
  {
    "id": "amount",
    "kind": "number",
    "label": {
      "en": "Second color (%)",
      "zh": "颜色二比例（%）"
    },
    "defaultValue": 50,
    "min": 0,
    "max": 100,
    "step": 1
  }
];
const runner = createCssRunner("color-mix");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-color-mixer.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
