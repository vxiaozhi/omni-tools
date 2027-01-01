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
    "defaultValue": "Review the following {{language}} change for correctness, security, maintainability, and missing tests.\n\nProject context: {{context}}\nConstraints: {{constraints}}\n\n```{{language}}\n{{code}}\n```\n\nReturn findings ordered by severity with file references and concrete fixes."
  },
  {
    "id": "language",
    "kind": "text",
    "label": {
      "en": "Language",
      "zh": "语言"
    },
    "defaultValue": "TypeScript"
  },
  {
    "id": "context",
    "kind": "text",
    "label": {
      "en": "Project context",
      "zh": "项目背景"
    },
    "defaultValue": "Browser-local React plugin"
  },
  {
    "id": "constraints",
    "kind": "text",
    "label": {
      "en": "Constraints",
      "zh": "约束"
    },
    "defaultValue": "No network calls or persistent storage"
  },
  {
    "id": "code",
    "kind": "textarea",
    "label": {
      "en": "Code",
      "zh": "代码"
    },
    "defaultValue": "export function example(value: number) { return value * 2; }"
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
    filename: "omnitools-code-review-prompt.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
