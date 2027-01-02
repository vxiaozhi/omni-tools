import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "price",
    "kind": "number",
    "label": {
      "en": "Vehicle price",
      "zh": "车辆价格"
    },
    "defaultValue": 30000,
    "min": 0,
    "max": 1000000000000,
    "step": 1
  },
  {
    "id": "tradeIn",
    "kind": "number",
    "label": {
      "en": "Trade-in or down payment",
      "zh": "置换或首付"
    },
    "defaultValue": 5000,
    "min": 0,
    "max": 1000000000000,
    "step": 1
  },
  {
    "id": "rate",
    "kind": "number",
    "label": {
      "en": "Annual interest rate (%)",
      "zh": "年利率（%）"
    },
    "defaultValue": 6.5,
    "min": 0,
    "max": 100,
    "step": 0.01
  },
  {
    "id": "months",
    "kind": "number",
    "label": {
      "en": "Term (months)",
      "zh": "期限（月）"
    },
    "defaultValue": 60,
    "min": 1,
    "max": 240,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Amount financed",
        "zh": "融资金额"
      },
      "expression": "max(0,price-tradeIn)"
    },
    {
      "label": {
        "en": "Monthly payment",
        "zh": "月供"
      },
      "expression": "max(0,price-tradeIn)*if(rate==0,1/months,(rate/1200)/(1-(1+rate/1200)^(-months)))"
    },
    {
      "label": {
        "en": "Total interest",
        "zh": "总利息"
      },
      "expression": "max(0,price-tradeIn)*if(rate==0,1/months,(rate/1200)/(1-(1+rate/1200)^(-months)))*months-max(0,price-tradeIn)"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-auto-loan-payment-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
