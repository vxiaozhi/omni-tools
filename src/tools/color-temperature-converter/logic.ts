import { createCssRunner } from "../_shared/auto/css";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "kelvin",
    "kind": "number",
    "label": {
      "en": "Color temperature (K)",
      "zh": "色温（K）"
    },
    "defaultValue": 6500,
    "min": 1000,
    "max": 40000,
    "step": 100
  }
];
const runner = createCssRunner("color-temperature");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-color-temperature-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
