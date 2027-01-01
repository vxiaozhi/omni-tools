import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "price",
    "kind": "number",
    "label": {
      "en": "Original price",
      "zh": "原价"
    },
    "defaultValue": 120,
    "min": 0,
    "max": 1000000000000,
    "step": 0.01
  },
  {
    "id": "discount",
    "kind": "number",
    "label": {
      "en": "Discount (%)",
      "zh": "折扣（%）"
    },
    "defaultValue": 25,
    "min": 0,
    "max": 100,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Savings",
        "zh": "节省金额"
      },
      "expression": "price*discount/100"
    },
    {
      "label": {
        "en": "Final price",
        "zh": "折后价"
      },
      "expression": "price*(1-discount/100)"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-discount-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
