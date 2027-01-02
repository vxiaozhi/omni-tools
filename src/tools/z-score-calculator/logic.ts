import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "value",
    "kind": "number",
    "label": {
      "en": "Observed value",
      "zh": "观测值"
    },
    "defaultValue": 82,
    "min": -1000000000000,
    "max": 1000000000000,
    "step": "any"
  },
  {
    "id": "mean",
    "kind": "number",
    "label": {
      "en": "Mean",
      "zh": "平均值"
    },
    "defaultValue": 70,
    "min": -1000000000000,
    "max": 1000000000000,
    "step": "any"
  },
  {
    "id": "sd",
    "kind": "number",
    "label": {
      "en": "Standard deviation",
      "zh": "标准差"
    },
    "defaultValue": 8,
    "min": 1e-9,
    "max": 1000000000000,
    "step": 0.001
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Z-score",
        "zh": "Z 分数"
      },
      "expression": "(value-mean)/sd"
    }
  ],
  "validations": [
    {
      "expression": "sd > 0",
      "error": {
        "en": "Standard deviation must be positive",
        "zh": "标准差必须大于 0"
      }
    }
  ]
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-z-score-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
