import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "future",
    "kind": "number",
    "label": {
      "en": "Future value",
      "zh": "未来金额"
    },
    "defaultValue": 20000,
    "min": 0,
    "max": 1000000000000,
    "step": 0.01
  },
  {
    "id": "rate",
    "kind": "number",
    "label": {
      "en": "Discount rate (%)",
      "zh": "折现率（%）"
    },
    "defaultValue": 6,
    "min": 0,
    "max": 1000,
    "step": 0.01
  },
  {
    "id": "years",
    "kind": "number",
    "label": {
      "en": "Years",
      "zh": "年数"
    },
    "defaultValue": 10,
    "min": 0,
    "max": 200,
    "step": 0.1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Present value",
        "zh": "现值"
      },
      "expression": "future/(1+rate/100)^years"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-present-value-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
