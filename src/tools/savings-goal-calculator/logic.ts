import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "target",
    "kind": "number",
    "label": {
      "en": "Target amount",
      "zh": "目标金额"
    },
    "defaultValue": 50000,
    "min": 0,
    "max": 1000000000000,
    "step": 0.01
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
  },
  {
    "id": "rate",
    "kind": "number",
    "label": {
      "en": "Annual return (%)",
      "zh": "年化收益率（%）"
    },
    "defaultValue": 4,
    "min": -100,
    "max": 1000,
    "step": 0.01
  },
  {
    "id": "months",
    "kind": "number",
    "label": {
      "en": "Months",
      "zh": "月数"
    },
    "defaultValue": 60,
    "min": 1,
    "max": 1200,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Monthly contribution",
        "zh": "每月储蓄"
      },
      "expression": "if(rate==0,max(0,target-current)/months,max(0,target-current)*(rate/1200)/((1+rate/1200)^months-1))"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-savings-goal-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
