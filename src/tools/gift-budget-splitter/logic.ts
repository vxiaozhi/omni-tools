import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "budget",
    "kind": "number",
    "label": {
      "en": "Total budget",
      "zh": "总预算"
    },
    "defaultValue": 300,
    "min": 0,
    "max": 1000000000,
    "step": 0.01
  },
  {
    "id": "people",
    "kind": "number",
    "label": {
      "en": "Gift recipients",
      "zh": "收礼人数"
    },
    "defaultValue": 5,
    "min": 1,
    "max": 1000,
    "step": 1
  },
  {
    "id": "reserve",
    "kind": "number",
    "label": {
      "en": "Reserve (%)",
      "zh": "预留比例（%）"
    },
    "defaultValue": 10,
    "min": 0,
    "max": 100,
    "step": 0.1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Reserve amount",
        "zh": "预留金额"
      },
      "expression": "budget*reserve/100"
    },
    {
      "label": {
        "en": "Per person",
        "zh": "每人预算"
      },
      "expression": "budget*(1-reserve/100)/people"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-gift-budget-splitter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
