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
    "defaultValue": "Context: {{context}}\nRole: {{role}}\nExamples: {{examples}}\nTask: {{task}}\nExpectation: {{expectation}}"
  },
  {
    "id": "context",
    "kind": "textarea",
    "label": {
      "en": "Context",
      "zh": "背景"
    },
    "defaultValue": "Describe the product and audience."
  },
  {
    "id": "role",
    "kind": "text",
    "label": {
      "en": "Role",
      "zh": "角色"
    },
    "defaultValue": "Senior product writer"
  },
  {
    "id": "examples",
    "kind": "textarea",
    "label": {
      "en": "Examples",
      "zh": "示例"
    },
    "defaultValue": "Paste one concise good example."
  },
  {
    "id": "task",
    "kind": "textarea",
    "label": {
      "en": "Task",
      "zh": "任务"
    },
    "defaultValue": "Write a 100-word feature announcement."
  },
  {
    "id": "expectation",
    "kind": "text",
    "label": {
      "en": "Expectation",
      "zh": "期望"
    },
    "defaultValue": "Clear, accurate, no hype"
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
    filename: "omnitools-create-prompt-builder.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
