import { createDateRunner } from "../_shared/auto/date";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "date",
    "kind": "date",
    "label": {
      "en": "Date in year",
      "zh": "年内日期"
    },
    "defaultValue": "2028-01-01"
  }
];
const runner = createDateRunner("leap-year");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-leap-year-checker.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
