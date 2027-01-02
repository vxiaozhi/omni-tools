import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "hours",
    "kind": "number",
    "label": {
      "en": "Hours",
      "zh": "工时"
    },
    "defaultValue": 12,
    "min": 0,
    "max": 1000000,
    "step": 0.1
  },
  {
    "id": "rate",
    "kind": "number",
    "label": {
      "en": "Hourly rate",
      "zh": "时薪"
    },
    "defaultValue": 75,
    "min": 0,
    "max": 1000000000,
    "step": 0.01
  },
  {
    "id": "tax",
    "kind": "number",
    "label": {
      "en": "Tax (%)",
      "zh": "税率（%）"
    },
    "defaultValue": 10,
    "min": 0,
    "max": 100,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Subtotal",
        "zh": "小计"
      },
      "expression": "hours*rate"
    },
    {
      "label": {
        "en": "Tax",
        "zh": "税额"
      },
      "expression": "hours*rate*tax/100"
    },
    {
      "label": {
        "en": "Invoice total",
        "zh": "发票总额"
      },
      "expression": "hours*rate*(1+tax/100)"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-invoice-total-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
