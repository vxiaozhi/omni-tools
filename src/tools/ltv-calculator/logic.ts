import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "arpu",
    "kind": "number",
    "label": {
      "en": "Monthly revenue per customer",
      "zh": "每客户月收入"
    },
    "defaultValue": 80,
    "min": 0,
    "max": 1000000000,
    "step": 0.01
  },
  {
    "id": "grossMargin",
    "kind": "number",
    "label": {
      "en": "Gross margin (%)",
      "zh": "毛利率（%）"
    },
    "defaultValue": 75,
    "min": 0,
    "max": 100,
    "step": 0.01
  },
  {
    "id": "churn",
    "kind": "number",
    "label": {
      "en": "Monthly churn (%)",
      "zh": "月流失率（%）"
    },
    "defaultValue": 3,
    "min": 0.01,
    "max": 100,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Customer lifetime value",
        "zh": "客户生命周期价值"
      },
      "expression": "arpu*grossMargin/100/(churn/100)"
    },
    {
      "label": {
        "en": "Average lifetime months",
        "zh": "平均生命周期月数"
      },
      "expression": "1/(churn/100)"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-ltv-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
