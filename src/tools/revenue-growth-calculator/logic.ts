import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "oldRevenue",
    "kind": "number",
    "label": {
      "en": "Previous period revenue",
      "zh": "上期收入"
    },
    "defaultValue": 100000,
    "min": 0.01,
    "max": 1000000000000,
    "step": 0.01
  },
  {
    "id": "newRevenue",
    "kind": "number",
    "label": {
      "en": "Current period revenue",
      "zh": "本期收入"
    },
    "defaultValue": 125000,
    "min": 0,
    "max": 1000000000000,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Absolute growth",
        "zh": "增长额"
      },
      "expression": "newRevenue-oldRevenue"
    },
    {
      "label": {
        "en": "Growth rate",
        "zh": "增长率"
      },
      "expression": "(newRevenue-oldRevenue)/oldRevenue*100",
      "suffix": "%"
    }
  ],
  "validations": [
    {
      "expression": "oldRevenue > 0",
      "error": {
        "en": "Previous revenue must be positive",
        "zh": "上期收入必须大于 0"
      }
    }
  ]
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-revenue-growth-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
