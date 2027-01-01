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
    "defaultValue": "Draft an email.\n\nRecipient: {{recipient}}\nPurpose: {{purpose}}\nKey points: {{points}}\nTone: {{tone}}\nLength: {{length}}\n\nReturn a subject line, concise body, and clear call to action."
  },
  {
    "id": "recipient",
    "kind": "text",
    "label": {
      "en": "Recipient",
      "zh": "收件人"
    },
    "defaultValue": "project stakeholder"
  },
  {
    "id": "purpose",
    "kind": "text",
    "label": {
      "en": "Purpose",
      "zh": "目的"
    },
    "defaultValue": "share the revised timeline"
  },
  {
    "id": "points",
    "kind": "textarea",
    "label": {
      "en": "Key points",
      "zh": "要点"
    },
    "defaultValue": "New completion date\nReason for the change\nNext decision needed"
  },
  {
    "id": "tone",
    "kind": "text",
    "label": {
      "en": "Tone",
      "zh": "语气"
    },
    "defaultValue": "professional and direct"
  },
  {
    "id": "length",
    "kind": "text",
    "label": {
      "en": "Length",
      "zh": "长度"
    },
    "defaultValue": "under 150 words"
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
    filename: "omnitools-email-draft-prompt.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
