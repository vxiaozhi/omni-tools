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
    "defaultValue": "| name | score |\n| --- | --- |\n| Alex | 92 |\n| Sam | 88 |"
  }
];
const runner = createDataRunner("markdown-csv");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-markdown-table-csv-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
