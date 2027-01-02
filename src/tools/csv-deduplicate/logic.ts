import { createDataRunner } from "../_shared/auto/data";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "input",
    "kind": "textarea",
    "label": {
      "en": "Input",
      "zh": "输入"
    },
    "defaultValue": "email,name\nsam@example.com,Sam\nsam@example.com,Sam Duplicate\nalex@example.com,Alex"
  },
  {
    "id": "column",
    "kind": "text",
    "label": {
      "en": "Column",
      "zh": "列名"
    },
    "defaultValue": "email"
  },
  {
    "id": "fullRow",
    "kind": "checkbox",
    "label": {
      "en": "Use full row",
      "zh": "按整行去重"
    },
    "defaultValue": false
  }
];
const runner = createDataRunner("csv-dedupe");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-csv-deduplicate.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
