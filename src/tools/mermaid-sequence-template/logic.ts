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
    "defaultValue": "sequenceDiagram\n  participant {{actor1}} as {{label1}}\n  participant {{actor2}} as {{label2}}\n  {{actor1}}->>{{actor2}}: {{message1}}\n  {{actor2}}-->>{{actor1}}: {{message2}}"
  },
  {
    "id": "actor1",
    "kind": "text",
    "label": {
      "en": "Actor 1 ID",
      "zh": "参与者 1 ID"
    },
    "defaultValue": "User"
  },
  {
    "id": "label1",
    "kind": "text",
    "label": {
      "en": "Actor 1 label",
      "zh": "参与者 1 名称"
    },
    "defaultValue": "User"
  },
  {
    "id": "actor2",
    "kind": "text",
    "label": {
      "en": "Actor 2 ID",
      "zh": "参与者 2 ID"
    },
    "defaultValue": "App"
  },
  {
    "id": "label2",
    "kind": "text",
    "label": {
      "en": "Actor 2 label",
      "zh": "参与者 2 名称"
    },
    "defaultValue": "Application"
  },
  {
    "id": "message1",
    "kind": "text",
    "label": {
      "en": "Request",
      "zh": "请求"
    },
    "defaultValue": "Submit request"
  },
  {
    "id": "message2",
    "kind": "text",
    "label": {
      "en": "Response",
      "zh": "响应"
    },
    "defaultValue": "Return result"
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
    filename: "omnitools-mermaid-sequence-template.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
