import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "annualExpense",
    "kind": "number",
    "label": {
      "en": "Annual retirement expense",
      "zh": "退休年支出"
    },
    "defaultValue": 48000,
    "min": 0,
    "max": 1000000000000,
    "step": 1
  },
  {
    "id": "withdrawalRate",
    "kind": "number",
    "label": {
      "en": "Safe withdrawal rate (%)",
      "zh": "安全提取率（%）"
    },
    "defaultValue": 4,
    "min": 0.1,
    "max": 100,
    "step": 0.1
  },
  {
    "id": "inflation",
    "kind": "number",
    "label": {
      "en": "Inflation (%)",
      "zh": "通胀率（%）"
    },
    "defaultValue": 3,
    "min": 0,
    "max": 100,
    "step": 0.1
  },
  {
    "id": "years",
    "kind": "number",
    "label": {
      "en": "Years until retirement",
      "zh": "距离退休年数"
    },
    "defaultValue": 20,
    "min": 0,
    "max": 100,
    "step": 0.1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Inflated annual expense",
        "zh": "通胀后年支出"
      },
      "expression": "annualExpense*(1+inflation/100)^years"
    },
    {
      "label": {
        "en": "Required corpus",
        "zh": "所需资金"
      },
      "expression": "annualExpense*(1+inflation/100)^years/(withdrawalRate/100)"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-retirement-corpus-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
