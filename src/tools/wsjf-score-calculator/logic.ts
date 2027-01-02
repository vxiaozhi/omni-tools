import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "costOfDelay",
    "kind": "number",
    "label": {
      "en": "Cost of delay",
      "zh": "延迟成本"
    },
    "defaultValue": 40,
    "min": 0,
    "max": 1000000000,
    "step": 0.1
  },
  {
    "id": "jobSize",
    "kind": "number",
    "label": {
      "en": "Job size",
      "zh": "工作量"
    },
    "defaultValue": 8,
    "min": 0.01,
    "max": 1000000000,
    "step": 0.1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "WSJF score",
        "zh": "WSJF 分数"
      },
      "expression": "costOfDelay/jobSize"
    }
  ],
  "validations": [
    {
      "expression": "jobSize > 0",
      "error": {
        "en": "Job size must be positive",
        "zh": "工作量必须大于 0"
      }
    }
  ]
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-wsjf-score-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
