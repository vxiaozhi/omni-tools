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
    "defaultValue": "Create an SEO content outline for the keyword \"{{keyword}}\".\n\nAudience: {{audience}}\nIntent: {{intent}}\nTone: {{tone}}\n\nInclude title options, search intent, H2/H3 outline, FAQs, internal-link ideas, and metadata suggestions. Do not invent statistics."
  },
  {
    "id": "keyword",
    "kind": "text",
    "label": {
      "en": "Primary keyword",
      "zh": "核心关键词"
    },
    "defaultValue": "local browser tools"
  },
  {
    "id": "audience",
    "kind": "text",
    "label": {
      "en": "Audience",
      "zh": "读者"
    },
    "defaultValue": "privacy-conscious professionals"
  },
  {
    "id": "intent",
    "kind": "text",
    "label": {
      "en": "Search intent",
      "zh": "搜索意图"
    },
    "defaultValue": "commercial investigation"
  },
  {
    "id": "tone",
    "kind": "text",
    "label": {
      "en": "Tone",
      "zh": "语气"
    },
    "defaultValue": "practical and trustworthy"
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
    filename: "omnitools-seo-outline-prompt.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
