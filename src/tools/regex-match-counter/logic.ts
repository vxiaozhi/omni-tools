import { createTextRunner } from "../_shared/auto/text";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "input",
    "kind": "textarea",
    "label": {
      "en": "Text",
      "zh": "文本"
    },
    "defaultValue": "id=10 id=20 id=30"
  },
  {
    "id": "term",
    "kind": "text",
    "label": {
      "en": "Pattern",
      "zh": "模式"
    },
    "defaultValue": "id=\\d+"
  },
  {
    "id": "caseSensitive",
    "kind": "checkbox",
    "label": {
      "en": "Case sensitive",
      "zh": "区分大小写"
    },
    "defaultValue": false
  },
  {
    "id": "useRegex",
    "kind": "checkbox",
    "label": {
      "en": "Regular expression",
      "zh": "使用正则表达式"
    },
    "defaultValue": true
  }
];
const config = {
  "operation": "count-occurrences"
};
const runner = createTextRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-regex-match-counter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
