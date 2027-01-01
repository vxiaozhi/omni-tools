import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "balance",
    "kind": "number",
    "label": {
      "en": "Balance",
      "zh": "账单余额"
    },
    "defaultValue": 2500,
    "min": 0,
    "max": 1000000000000,
    "step": 0.01
  },
  {
    "id": "percent",
    "kind": "number",
    "label": {
      "en": "Minimum percent (%)",
      "zh": "最低还款比例（%）"
    },
    "defaultValue": 2,
    "min": 0,
    "max": 100,
    "step": 0.1
  },
  {
    "id": "floor",
    "kind": "number",
    "label": {
      "en": "Minimum floor",
      "zh": "最低金额"
    },
    "defaultValue": 25,
    "min": 0,
    "max": 100000,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Minimum payment",
        "zh": "最低还款额"
      },
      "expression": "min(balance,max(floor,balance*percent/100))"
    },
    {
      "label": {
        "en": "Remaining balance",
        "zh": "剩余余额"
      },
      "expression": "max(0,balance-min(balance,max(floor,balance*percent/100)))"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-credit-card-minimum-payment.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
