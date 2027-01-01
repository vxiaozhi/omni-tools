import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "current",
    "kind": "number",
    "label": {
      "en": "Current grade",
      "zh": "当前成绩"
    },
    "defaultValue": 84,
    "min": 0,
    "max": 100,
    "step": 0.1
  },
  {
    "id": "currentWeight",
    "kind": "number",
    "label": {
      "en": "Current weight (%)",
      "zh": "当前权重（%）"
    },
    "defaultValue": 70,
    "min": 0,
    "max": 100,
    "step": 0.1
  },
  {
    "id": "target",
    "kind": "number",
    "label": {
      "en": "Target final grade",
      "zh": "目标总评"
    },
    "defaultValue": 90,
    "min": 0,
    "max": 100,
    "step": 0.1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Needed final exam score",
        "zh": "期末所需成绩"
      },
      "expression": "(target-current*currentWeight/100)/(1-currentWeight/100)"
    }
  ],
  "validations": [
    {
      "expression": "currentWeight < 100",
      "error": {
        "en": "Current weight must be below 100%",
        "zh": "当前权重必须低于 100%"
      }
    }
  ]
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-final-grade-needed.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
