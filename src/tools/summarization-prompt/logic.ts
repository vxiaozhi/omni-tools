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
    "defaultValue": "Summarize the text for {{audience}} in {{length}}.\n\nFocus on: {{focus}}\nOmit: {{omit}}\nReturn: {{format}}\n\nText:\n{{text}}"
  },
  {
    "id": "audience",
    "kind": "text",
    "label": {
      "en": "Audience",
      "zh": "读者"
    },
    "defaultValue": "engineering managers"
  },
  {
    "id": "length",
    "kind": "text",
    "label": {
      "en": "Length",
      "zh": "长度"
    },
    "defaultValue": "five bullet points"
  },
  {
    "id": "focus",
    "kind": "text",
    "label": {
      "en": "Focus",
      "zh": "重点"
    },
    "defaultValue": "decisions, risks, and next steps"
  },
  {
    "id": "omit",
    "kind": "text",
    "label": {
      "en": "Omit",
      "zh": "省略"
    },
    "defaultValue": "repetitive background"
  },
  {
    "id": "format",
    "kind": "text",
    "label": {
      "en": "Output format",
      "zh": "输出格式"
    },
    "defaultValue": "bullets followed by action items"
  },
  {
    "id": "text",
    "kind": "textarea",
    "label": {
      "en": "Text",
      "zh": "文本"
    },
    "defaultValue": "粘贴待总结文本"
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
    filename: "omnitools-summarization-prompt.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
