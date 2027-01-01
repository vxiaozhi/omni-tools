import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "people",
    "kind": "number",
    "label": {
      "en": "Team members",
      "zh": "团队人数"
    },
    "defaultValue": 6,
    "min": 1,
    "max": 1000,
    "step": 1
  },
  {
    "id": "days",
    "kind": "number",
    "label": {
      "en": "Working days",
      "zh": "工作天数"
    },
    "defaultValue": 10,
    "min": 1,
    "max": 365,
    "step": 1
  },
  {
    "id": "hoursPerDay",
    "kind": "number",
    "label": {
      "en": "Hours per day",
      "zh": "每日工时"
    },
    "defaultValue": 6,
    "min": 0,
    "max": 24,
    "step": 0.1
  },
  {
    "id": "focusFactor",
    "kind": "number",
    "label": {
      "en": "Focus factor (%)",
      "zh": "专注系数（%）"
    },
    "defaultValue": 70,
    "min": 0,
    "max": 100,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Available person-hours",
        "zh": "可用人时"
      },
      "expression": "people*days*hoursPerDay*focusFactor/100"
    },
    {
      "label": {
        "en": "Available person-days",
        "zh": "可用人天"
      },
      "expression": "people*days*hoursPerDay*focusFactor/100/hoursPerDay"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-sprint-capacity-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
