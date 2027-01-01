import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "bill",
    "kind": "number",
    "label": {
      "en": "Bill",
      "zh": "账单金额"
    },
    "defaultValue": 86,
    "min": 0,
    "max": 1000000000000,
    "step": 0.01
  },
  {
    "id": "tip",
    "kind": "number",
    "label": {
      "en": "Tip (%)",
      "zh": "小费（%）"
    },
    "defaultValue": 15,
    "min": 0,
    "max": 100,
    "step": 0.1
  },
  {
    "id": "people",
    "kind": "number",
    "label": {
      "en": "People",
      "zh": "人数"
    },
    "defaultValue": 2,
    "min": 1,
    "max": 1000,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Tip",
        "zh": "小费"
      },
      "expression": "bill*tip/100"
    },
    {
      "label": {
        "en": "Total",
        "zh": "合计"
      },
      "expression": "bill*(1+tip/100)"
    },
    {
      "label": {
        "en": "Per person",
        "zh": "人均"
      },
      "expression": "bill*(1+tip/100)/people"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-tip-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
