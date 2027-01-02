import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "correct",
    "kind": "number",
    "label": {
      "en": "Correct answers",
      "zh": "正确题数"
    },
    "defaultValue": 42,
    "min": 0,
    "max": 1000000000,
    "step": 1
  },
  {
    "id": "total",
    "kind": "number",
    "label": {
      "en": "Total questions",
      "zh": "总题数"
    },
    "defaultValue": 50,
    "min": 0.01,
    "max": 1000000000,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Percentage",
        "zh": "百分比"
      },
      "expression": "correct/total*100",
      "suffix": "%"
    },
    {
      "label": {
        "en": "Incorrect",
        "zh": "错误题数"
      },
      "expression": "max(0,total-correct)"
    }
  ],
  "validations": [
    {
      "expression": "total > 0",
      "error": {
        "en": "Total questions must be positive",
        "zh": "总题数必须大于 0"
      }
    }
  ]
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-test-score-percentage.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
