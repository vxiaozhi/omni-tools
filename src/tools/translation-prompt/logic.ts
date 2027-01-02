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
    "defaultValue": "Translate from {{source}} to {{target}}.\n\nAudience: {{audience}}\nTone: {{tone}}\nGlossary: {{glossary}}\n\nPreserve meaning, formatting, code, and product names. Flag ambiguous phrases.\n\nText:\n{{text}}"
  },
  {
    "id": "source",
    "kind": "text",
    "label": {
      "en": "Source language",
      "zh": "源语言"
    },
    "defaultValue": "Chinese"
  },
  {
    "id": "target",
    "kind": "text",
    "label": {
      "en": "Target language",
      "zh": "目标语言"
    },
    "defaultValue": "English"
  },
  {
    "id": "audience",
    "kind": "text",
    "label": {
      "en": "Audience",
      "zh": "读者"
    },
    "defaultValue": "software developers"
  },
  {
    "id": "tone",
    "kind": "text",
    "label": {
      "en": "Tone",
      "zh": "语气"
    },
    "defaultValue": "concise and natural"
  },
  {
    "id": "glossary",
    "kind": "text",
    "label": {
      "en": "Glossary",
      "zh": "术语表"
    },
    "defaultValue": "OmniTools = OmniTools"
  },
  {
    "id": "text",
    "kind": "textarea",
    "label": {
      "en": "Text",
      "zh": "文本"
    },
    "defaultValue": "粘贴待翻译文本"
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
    filename: "omnitools-translation-prompt.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
