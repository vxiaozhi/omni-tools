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
    "defaultValue": 5000,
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
    "defaultValue": 22,
    "min": 0,
    "max": 1000,
    "step": 0.01
  },
  {
    "id": "payment",
    "kind": "number",
    "label": {
      "en": "Monthly payment",
      "zh": "每月还款"
    },
    "defaultValue": 150,
    "min": 0.01,
    "max": 1000000000000,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Payoff months",
        "zh": "还清月数"
      },
      "expression": "if(rate==0,balance/payment,if(payment<=balance*rate/1200,999999,ln(payment/(payment-balance*rate/1200))/ln(1+rate/1200)))"
    },
    {
      "label": {
        "en": "Payoff years",
        "zh": "还清年数"
      },
      "expression": "if(rate==0,balance/payment/12,if(payment<=balance*rate/1200,999999,ln(payment/(payment-balance*rate/1200))/ln(1+rate/1200)/12))"
    }
  ],
  "validations": [
    {
      "expression": "payment > balance*rate/1200 || rate == 0",
      "error": {
        "en": "Payment is too low to reduce this balance",
        "zh": "还款额过低，无法减少该余额"
      }
    }
  ]
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-credit-card-payoff-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
