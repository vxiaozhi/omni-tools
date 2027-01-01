import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "principal",
    "kind": "number",
    "label": {
      "en": "Loan principal",
      "zh": "贷款本金"
    },
    "defaultValue": 20000,
    "min": 0,
    "max": 1000000000000,
    "step": 0.01
  },
  {
    "id": "rate",
    "kind": "number",
    "label": {
      "en": "Annual interest rate (%)",
      "zh": "年利率（%）"
    },
    "defaultValue": 6,
    "min": 0,
    "max": 1000,
    "step": 0.01
  },
  {
    "id": "months",
    "kind": "number",
    "label": {
      "en": "Term (months)",
      "zh": "期限（月）"
    },
    "defaultValue": 48,
    "min": 1,
    "max": 1200,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Monthly payment",
        "zh": "月供"
      },
      "expression": "if(rate==0,principal/months,principal*(rate/1200)/(1-(1+rate/1200)^(-months)))"
    },
    {
      "label": {
        "en": "Total paid",
        "zh": "总还款"
      },
      "expression": "if(rate==0,principal,principal*(rate/1200)/(1-(1+rate/1200)^(-months))*months)"
    },
    {
      "label": {
        "en": "Total interest",
        "zh": "总利息"
      },
      "expression": "if(rate==0,0,principal*(rate/1200)/(1-(1+rate/1200)^(-months))*months-principal)"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-loan-monthly-payment.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
