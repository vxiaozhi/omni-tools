import { createTextRunner } from "../_shared/auto/text";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "input",
    "kind": "textarea",
    "label": {
      "en": "Input",
      "zh": "输入"
    },
    "defaultValue": "const oldName = oldName + 1;"
  },
  {
    "id": "find",
    "kind": "text",
    "label": {
      "en": "Find",
      "zh": "查找"
    },
    "defaultValue": "oldName"
  },
  {
    "id": "replacement",
    "kind": "text",
    "label": {
      "en": "Replacement",
      "zh": "替换"
    },
    "defaultValue": "newName"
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
      "en": "Use regular expression",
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
    filename: "omnitools-code-regex-replacer.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
