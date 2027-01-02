import { createDateRunner } from "../_shared/auto/date";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "start",
    "kind": "date",
    "label": {
      "en": "First day of last period",
      "zh": "末次月经第一天"
    },
    "defaultValue": "2026-12-01"
  },
  {
    "id": "amount",
    "kind": "number",
    "label": {
      "en": "Days to add",
      "zh": "增加天数"
    },
    "defaultValue": 280,
    "min": 1,
    "max": 500,
    "step": 1
  },
  {
    "id": "unit",
    "kind": "select",
    "label": {
      "en": "Unit",
      "zh": "单位"
    },
    "defaultValue": "days",
    "options": [
      {
        "value": "days",
        "label": {
          "en": "Days",
          "zh": "天"
        }
      }
    ]
  }
];
const runner = createDateRunner("date-add");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-pregnancy-due-date-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
