import { createDateRunner } from "../_shared/auto/date";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "start",
    "kind": "date",
    "label": {
      "en": "Start date",
      "zh": "开始日期"
    },
    "defaultValue": "2027-01-01"
  },
  {
    "id": "amount",
    "kind": "number",
    "label": {
      "en": "Amount",
      "zh": "数量"
    },
    "defaultValue": 30,
    "min": -100000,
    "max": 100000,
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
      },
      {
        "value": "weeks",
        "label": {
          "en": "Weeks",
          "zh": "周"
        }
      },
      {
        "value": "months",
        "label": {
          "en": "Months",
          "zh": "月"
        }
      },
      {
        "value": "years",
        "label": {
          "en": "Years",
          "zh": "年"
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
    filename: "omnitools-date-add-subtract.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
