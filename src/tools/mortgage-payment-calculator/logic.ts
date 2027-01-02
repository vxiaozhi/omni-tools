import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "price",
    "kind": "number",
    "label": {
      "en": "Home price",
      "zh": "房屋价格"
    },
    "defaultValue": 350000,
    "min": 0,
    "max": 1000000000000,
    "step": 1
  },
  {
    "id": "downPct",
    "kind": "number",
    "label": {
      "en": "Down payment (%)",
      "zh": "首付比例（%）"
    },
    "defaultValue": 20,
    "min": 0,
    "max": 100,
    "step": 0.1
  },
  {
    "id": "rate",
    "kind": "number",
    "label": {
      "en": "Annual interest rate (%)",
      "zh": "年利率（%）"
    },
    "defaultValue": 5.5,
    "min": 0,
    "max": 100,
    "step": 0.01
  },
  {
    "id": "years",
    "kind": "number",
    "label": {
      "en": "Term (years)",
      "zh": "期限（年）"
    },
    "defaultValue": 30,
    "min": 1,
    "max": 50,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Loan principal",
        "zh": "贷款本金"
      },
      "expression": "price*(1-downPct/100)"
    },
    {
      "label": {
        "en": "Monthly payment",
        "zh": "月供"
      },
      "expression": "price*(1-downPct/100)*if(rate==0,1/(years*12),(rate/1200)/(1-(1+rate/1200)^(-years*12)))"
    },
    {
      "label": {
        "en": "Total interest",
        "zh": "总利息"
      },
      "expression": "price*(1-downPct/100)*if(rate==0,1/(years*12),(rate/1200)/(1-(1+rate/1200)^(-years*12)))*years*12-price*(1-downPct/100)"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-mortgage-payment-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
