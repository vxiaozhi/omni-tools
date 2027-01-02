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
    "defaultValue": "name,score\nSam,88\nAlex,92\nTaylor,95"
  },
  {
    "id": "column",
    "kind": "text",
    "label": {
      "en": "Column",
      "zh": "列名"
    },
    "defaultValue": "score"
  },
  {
    "id": "numeric",
    "kind": "checkbox",
    "label": {
      "en": "Numeric sort",
      "zh": "按数值排序"
    },
    "defaultValue": true
  },
  {
    "id": "reverse",
    "kind": "checkbox",
    "label": {
      "en": "Reverse",
      "zh": "逆序"
    },
    "defaultValue": false
  }
];
const runner = createDataRunner("csv-sort");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-csv-row-sorter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
