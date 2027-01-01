import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "price",
    "kind": "number",
    "label": {
      "en": "Price before tax",
      "zh": "税前价格"
    },
    "defaultValue": 100,
    "min": 0,
    "max": 1000000000000,
    "step": 0.01
  },
  {
    "id": "rate",
    "kind": "number",
    "label": {
      "en": "Tax rate (%)",
      "zh": "税率（%）"
    },
    "defaultValue": 8.25,
    "min": 0,
    "max": 100,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Tax",
        "zh": "税额"
      },
      "expression": "price*rate/100"
    },
    {
      "label": {
        "en": "Total",
        "zh": "含税总价"
      },
      "expression": "price*(1+rate/100)"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-sales-tax-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
