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
    "id": "end",
    "kind": "date",
    "label": {
      "en": "End date",
      "zh": "结束日期"
    },
    "defaultValue": "2027-01-31"
  }
];
const runner = createDateRunner("business-days");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-business-day-counter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
