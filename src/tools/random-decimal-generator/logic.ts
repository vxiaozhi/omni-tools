import { createGeneratorRunner } from "../_shared/auto/generator";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "min",
    "kind": "number",
    "label": {
      "en": "Minimum",
      "zh": "最小值"
    },
    "defaultValue": 0,
    "min": -1000000000000,
    "max": 1000000000000,
    "step": "any"
  },
  {
    "id": "max",
    "kind": "number",
    "label": {
      "en": "Maximum",
      "zh": "最大值"
    },
    "defaultValue": 1,
    "min": -1000000000000,
    "max": 1000000000000,
    "step": "any"
  },
  {
    "id": "digits",
    "kind": "number",
    "label": {
      "en": "Decimal places",
      "zh": "小数位数"
    },
    "defaultValue": 4,
    "min": 0,
    "max": 12,
    "step": 1
  }
];
const runner = createGeneratorRunner("random-decimal");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-random-decimal-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
  regenerate: true,
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
