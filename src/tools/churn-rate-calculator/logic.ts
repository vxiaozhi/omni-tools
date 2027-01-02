import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "start",
    "kind": "number",
    "label": {
      "en": "Customers at start",
      "zh": "期初客户数"
    },
    "defaultValue": 500,
    "min": 0,
    "max": 1000000000,
    "step": 1
  },
  {
    "id": "lost",
    "kind": "number",
    "label": {
      "en": "Customers lost",
      "zh": "流失客户数"
    },
    "defaultValue": 15,
    "min": 0,
    "max": 1000000000,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Churn rate",
        "zh": "流失率"
      },
      "expression": "lost/start*100",
      "suffix": "%"
    },
    {
      "label": {
        "en": "Retention rate",
        "zh": "留存率"
      },
      "expression": "(1-lost/start)*100",
      "suffix": "%"
    }
  ],
  "validations": [
    {
      "expression": "start > 0 && lost <= start",
      "error": {
        "en": "Start customers must be positive and lost cannot exceed start",
        "zh": "期初客户数必须大于 0，且流失数不能超过期初数"
      }
    }
  ]
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-churn-rate-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
