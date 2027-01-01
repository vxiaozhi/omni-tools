import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "optimistic",
    "kind": "number",
    "label": {
      "en": "Optimistic",
      "zh": "乐观值"
    },
    "defaultValue": 3,
    "min": 0,
    "max": 1000000000,
    "step": 0.1
  },
  {
    "id": "likely",
    "kind": "number",
    "label": {
      "en": "Most likely",
      "zh": "最可能值"
    },
    "defaultValue": 5,
    "min": 0,
    "max": 1000000000,
    "step": 0.1
  },
  {
    "id": "pessimistic",
    "kind": "number",
    "label": {
      "en": "Pessimistic",
      "zh": "悲观值"
    },
    "defaultValue": 11,
    "min": 0,
    "max": 1000000000,
    "step": 0.1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "PERT estimate",
        "zh": "PERT 估算"
      },
      "expression": "(optimistic+4*likely+pessimistic)/6"
    },
    {
      "label": {
        "en": "Standard deviation",
        "zh": "标准差"
      },
      "expression": "(pessimistic-optimistic)/6"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-three-point-estimate.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
