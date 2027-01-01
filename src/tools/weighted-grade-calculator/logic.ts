import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "s1",
    "kind": "number",
    "label": {
      "en": "Score 1",
      "zh": "成绩 1"
    },
    "defaultValue": 88,
    "min": 0,
    "max": 100,
    "step": 0.1
  },
  {
    "id": "w1",
    "kind": "number",
    "label": {
      "en": "Weight 1 (%)",
      "zh": "权重 1（%）"
    },
    "defaultValue": 40,
    "min": 0,
    "max": 100,
    "step": 0.1
  },
  {
    "id": "s2",
    "kind": "number",
    "label": {
      "en": "Score 2",
      "zh": "成绩 2"
    },
    "defaultValue": 94,
    "min": 0,
    "max": 100,
    "step": 0.1
  },
  {
    "id": "w2",
    "kind": "number",
    "label": {
      "en": "Weight 2 (%)",
      "zh": "权重 2（%）"
    },
    "defaultValue": 60,
    "min": 0,
    "max": 100,
    "step": 0.1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Weighted grade",
        "zh": "加权成绩"
      },
      "expression": "(s1*w1+s2*w2)/(w1+w2)"
    },
    {
      "label": {
        "en": "Total weight",
        "zh": "总权重"
      },
      "expression": "w1+w2"
    }
  ],
  "validations": [
    {
      "expression": "w1+w2 > 0",
      "error": {
        "en": "Total weight must be positive",
        "zh": "总权重必须大于 0"
      }
    }
  ]
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-weighted-grade-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
