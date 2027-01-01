import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "expenses",
    "kind": "number",
    "label": {
      "en": "Monthly essential expenses",
      "zh": "每月必要支出"
    },
    "defaultValue": 3500,
    "min": 0,
    "max": 1000000000000,
    "step": 0.01
  },
  {
    "id": "months",
    "kind": "number",
    "label": {
      "en": "Months of coverage",
      "zh": "覆盖月数"
    },
    "defaultValue": 6,
    "min": 1,
    "max": 60,
    "step": 1
  },
  {
    "id": "current",
    "kind": "number",
    "label": {
      "en": "Current savings",
      "zh": "当前储蓄"
    },
    "defaultValue": 5000,
    "min": 0,
    "max": 1000000000000,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Target fund",
        "zh": "目标基金"
      },
      "expression": "expenses*months"
    },
    {
      "label": {
        "en": "Gap",
        "zh": "资金缺口"
      },
      "expression": "max(0,expenses*months-current)"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-emergency-fund-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
