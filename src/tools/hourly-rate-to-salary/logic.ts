import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "hourly",
    "kind": "number",
    "label": {
      "en": "Hourly rate",
      "zh": "时薪"
    },
    "defaultValue": 40,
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
    "min": 0,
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
    "min": 0,
    "max": 53,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Annual salary",
        "zh": "年薪"
      },
      "expression": "hourly*hoursPerWeek*weeksPerYear"
    },
    {
      "label": {
        "en": "Monthly equivalent",
        "zh": "月薪等值"
      },
      "expression": "hourly*hoursPerWeek*weeksPerYear/12"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-hourly-rate-to-salary.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
