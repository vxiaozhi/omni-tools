import { createGeneratorRunner } from "../_shared/auto/generator";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "length",
    "kind": "number",
    "label": {
      "en": "Digits",
      "zh": "位数"
    },
    "defaultValue": 6,
    "min": 4,
    "max": 24,
    "step": 1
  }
];
const runner = createGeneratorRunner("pin");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-pin-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
  regenerate: true,
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
