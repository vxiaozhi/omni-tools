import { createDateRunner } from "../_shared/auto/date";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "date",
    "kind": "date",
    "label": {
      "en": "Date",
      "zh": "日期"
    },
    "defaultValue": "2027-01-01"
  }
];
const runner = createDateRunner("week-info");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-iso-week-information.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
