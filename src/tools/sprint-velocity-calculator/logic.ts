import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "committed",
    "kind": "number",
    "label": {
      "en": "Committed points",
      "zh": "承诺点数"
    },
    "defaultValue": 50,
    "min": 0,
    "max": 1000000000,
    "step": 1
  },
  {
    "id": "completed",
    "kind": "number",
    "label": {
      "en": "Completed points",
      "zh": "完成点数"
    },
    "defaultValue": 42,
    "min": 0,
    "max": 1000000000,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Completion rate",
        "zh": "完成率"
      },
      "expression": "completed/committed*100",
      "suffix": "%"
    },
    {
      "label": {
        "en": "Remaining points",
        "zh": "剩余点数"
      },
      "expression": "max(0,committed-completed)"
    }
  ],
  "validations": [
    {
      "expression": "committed > 0",
      "error": {
        "en": "Committed points must be positive",
        "zh": "承诺点数必须大于 0"
      }
    }
  ]
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-sprint-velocity-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
