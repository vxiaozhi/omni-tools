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
    "defaultValue": "order-123 order-456"
  },
  {
    "id": "find",
    "kind": "text",
    "label": {
      "en": "Pattern",
      "zh": "模式"
    },
    "defaultValue": "\\d+"
  },
  {
    "id": "replacement",
    "kind": "text",
    "label": {
      "en": "Replace with",
      "zh": "替换为"
    },
    "defaultValue": "#"
  },
  {
    "id": "flags",
    "kind": "text",
    "label": {
      "en": "Flags",
      "zh": "标志"
    },
    "defaultValue": "g"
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
  "operation": "replace"
};
const runner = createTextRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-regex-text-replacer.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
