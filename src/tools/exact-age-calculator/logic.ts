import { createDateRunner } from "../_shared/auto/date";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "date",
    "kind": "date",
    "label": {
      "en": "Birth date",
      "zh": "出生日期"
    },
    "defaultValue": "1990-01-01"
  },
  {
    "id": "asOf",
    "kind": "date",
    "label": {
      "en": "As of date",
      "zh": "计算日期"
    },
    "defaultValue": "2027-01-01"
  }
];
const runner = createDateRunner("age");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-exact-age-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
