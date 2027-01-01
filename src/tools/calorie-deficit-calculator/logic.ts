import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "tdee",
    "kind": "number",
    "label": {
      "en": "TDEE",
      "zh": "每日总消耗"
    },
    "defaultValue": 2200,
    "min": 500,
    "max": 20000,
    "step": 1
  },
  {
    "id": "deficit",
    "kind": "number",
    "label": {
      "en": "Daily deficit",
      "zh": "每日缺口"
    },
    "defaultValue": 500,
    "min": 0,
    "max": 5000,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Target intake",
        "zh": "目标摄入"
      },
      "expression": "max(0,tdee-deficit)",
      "suffix": "kcal/day"
    },
    {
      "label": {
        "en": "Estimated weekly loss",
        "zh": "预计每周减重"
      },
      "expression": "deficit*7/7700",
      "suffix": "kg/week"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-calorie-deficit-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
