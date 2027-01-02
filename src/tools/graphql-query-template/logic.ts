import { createTextRunner } from "../_shared/auto/text";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "input",
    "kind": "textarea",
    "label": {
      "en": "Template",
      "zh": "模板"
    },
    "defaultValue": "query {{name}} {\n  {{field}}({{arguments}}) {\n    {{selection}}\n  }\n}"
  },
  {
    "id": "name",
    "kind": "text",
    "label": {
      "en": "Operation name",
      "zh": "操作名"
    },
    "defaultValue": "GetItems"
  },
  {
    "id": "field",
    "kind": "text",
    "label": {
      "en": "Root field",
      "zh": "根字段"
    },
    "defaultValue": "items"
  },
  {
    "id": "arguments",
    "kind": "text",
    "label": {
      "en": "Arguments",
      "zh": "参数"
    },
    "defaultValue": "limit: 20"
  },
  {
    "id": "selection",
    "kind": "text",
    "label": {
      "en": "Selection",
      "zh": "选择字段"
    },
    "defaultValue": "id\\n    name"
  }
];
const config = {
  "operation": "template"
};
const runner = createTextRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-graphql-query-template.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
