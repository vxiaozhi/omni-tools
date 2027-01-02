import { createCssRunner } from "../_shared/auto/css";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "color1",
    "kind": "color",
    "label": {
      "en": "Base color",
      "zh": "基础颜色"
    },
    "defaultValue": "#2563eb"
  },
  {
    "id": "count",
    "kind": "number",
    "label": {
      "en": "Steps",
      "zh": "色阶数"
    },
    "defaultValue": 8,
    "min": 3,
    "max": 20,
    "step": 1
  }
];
const runner = createCssRunner("color-shades");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-color-shades-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
