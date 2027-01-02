import { createDateRunner } from "../_shared/auto/date";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "input",
    "kind": "text",
    "label": {
      "en": "Timestamp or date",
      "zh": "时间戳或日期"
    },
    "defaultValue": "2027-01-01T00:00:00Z"
  },
  {
    "id": "unit",
    "kind": "select",
    "label": {
      "en": "Numeric unit",
      "zh": "数字单位"
    },
    "defaultValue": "seconds",
    "options": [
      {
        "value": "seconds",
        "label": {
          "en": "Seconds",
          "zh": "秒"
        }
      },
      {
        "value": "milliseconds",
        "label": {
          "en": "Milliseconds",
          "zh": "毫秒"
        }
      }
    ]
  }
];
const runner = createDateRunner("timestamp");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-unix-timestamp-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
