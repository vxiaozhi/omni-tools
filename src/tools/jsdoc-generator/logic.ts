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
    "defaultValue": "/**\n * {{summary}}\n * @param {{{{type}}}} {{name}} - {{description}}\n * @returns {{returnType}} {{returnDescription}}\n */"
  },
  {
    "id": "summary",
    "kind": "text",
    "label": {
      "en": "Summary",
      "zh": "摘要"
    },
    "defaultValue": "Calculate a total"
  },
  {
    "id": "name",
    "kind": "text",
    "label": {
      "en": "Parameter name",
      "zh": "参数名"
    },
    "defaultValue": "items"
  },
  {
    "id": "type",
    "kind": "text",
    "label": {
      "en": "Parameter type",
      "zh": "参数类型"
    },
    "defaultValue": "string[]"
  },
  {
    "id": "description",
    "kind": "text",
    "label": {
      "en": "Parameter description",
      "zh": "参数说明"
    },
    "defaultValue": "Values to process"
  },
  {
    "id": "returnType",
    "kind": "text",
    "label": {
      "en": "Return type",
      "zh": "返回类型"
    },
    "defaultValue": "number"
  },
  {
    "id": "returnDescription",
    "kind": "text",
    "label": {
      "en": "Return description",
      "zh": "返回说明"
    },
    "defaultValue": "The calculated total"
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
    filename: "omnitools-jsdoc-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
