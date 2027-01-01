import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "startingCash",
    "kind": "number",
    "label": {
      "en": "Starting cash",
      "zh": "期初现金"
    },
    "defaultValue": 500000,
    "min": 0,
    "max": 1000000000000,
    "step": 0.01
  },
  {
    "id": "endingCash",
    "kind": "number",
    "label": {
      "en": "Ending cash",
      "zh": "期末现金"
    },
    "defaultValue": 380000,
    "min": 0,
    "max": 1000000000000,
    "step": 0.01
  },
  {
    "id": "months",
    "kind": "number",
    "label": {
      "en": "Months",
      "zh": "月数"
    },
    "defaultValue": 1,
    "min": 1,
    "max": 1200,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Monthly burn",
        "zh": "月现金消耗"
      },
      "expression": "(startingCash-endingCash)/months"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-burn-rate-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
