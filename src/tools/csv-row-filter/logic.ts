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
    "defaultValue": "name,team,score\nAlex,core,92\nSam,design,88\nTaylor,core,95"
  },
  {
    "id": "column",
    "kind": "text",
    "label": {
      "en": "Column",
      "zh": "列名"
    },
    "defaultValue": "team"
  },
  {
    "id": "term",
    "kind": "text",
    "label": {
      "en": "Contains",
      "zh": "包含"
    },
    "defaultValue": "core"
  },
  {
    "id": "invert",
    "kind": "checkbox",
    "label": {
      "en": "Invert",
      "zh": "反向"
    },
    "defaultValue": false
  }
];
const runner = createDataRunner("csv-filter");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-csv-row-filter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
