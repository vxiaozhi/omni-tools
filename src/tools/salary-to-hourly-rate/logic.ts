import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "annual",
    "kind": "number",
    "label": {
      "en": "Annual salary",
      "zh": "年薪"
    },
    "defaultValue": 80000,
    "min": 0,
    "max": 1000000000000,
    "step": 0.01
  },
  {
    "id": "hoursPerWeek",
    "kind": "number",
    "label": {
      "en": "Hours per week",
      "zh": "每周工时"
    },
    "defaultValue": 40,
    "min": 0.01,
    "max": 168,
    "step": 0.1
  },
  {
    "id": "weeksPerYear",
    "kind": "number",
    "label": {
      "en": "Paid weeks per year",
      "zh": "每年计薪周数"
    },
    "defaultValue": 52,
    "min": 1,
    "max": 53,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Hourly equivalent",
        "zh": "时薪等值"
      },
      "expression": "annual/(hoursPerWeek*weeksPerYear)"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-salary-to-hourly-rate.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
