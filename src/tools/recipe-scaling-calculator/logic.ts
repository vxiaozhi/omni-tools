import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "original",
    "kind": "number",
    "label": {
      "en": "Original servings",
      "zh": "原始份数"
    },
    "defaultValue": 4,
    "min": 0.1,
    "max": 10000,
    "step": 0.1
  },
  {
    "id": "target",
    "kind": "number",
    "label": {
      "en": "Target servings",
      "zh": "目标份数"
    },
    "defaultValue": 6,
    "min": 0.1,
    "max": 10000,
    "step": 0.1
  },
  {
    "id": "amount",
    "kind": "number",
    "label": {
      "en": "Original ingredient amount",
      "zh": "原食材用量"
    },
    "defaultValue": 200,
    "min": 0,
    "max": 1000000,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Ingredient multiplier",
        "zh": "缩放倍数"
      },
      "expression": "target/original"
    },
    {
      "label": {
        "en": "Scaled amount",
        "zh": "缩放后用量"
      },
      "expression": "amount*target/original"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-recipe-scaling-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
