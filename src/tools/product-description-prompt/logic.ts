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
    "defaultValue": "Write a product description for {{product}}.\n\nAudience: {{audience}}\nProblem: {{problem}}\nBenefits: {{benefits}}\nKeywords: {{keywords}}\nTone: {{tone}}\n\nAvoid unsupported claims. Include one short call to action."
  },
  {
    "id": "product",
    "kind": "text",
    "label": {
      "en": "Product",
      "zh": "产品"
    },
    "defaultValue": "OmniTools"
  },
  {
    "id": "audience",
    "kind": "text",
    "label": {
      "en": "Audience",
      "zh": "目标用户"
    },
    "defaultValue": "privacy-conscious teams"
  },
  {
    "id": "problem",
    "kind": "text",
    "label": {
      "en": "Problem",
      "zh": "解决问题"
    },
    "defaultValue": "Sensitive data is copied into online utilities."
  },
  {
    "id": "benefits",
    "kind": "text",
    "label": {
      "en": "Benefits",
      "zh": "核心价值"
    },
    "defaultValue": "Runs locally, isolated sandbox, bilingual"
  },
  {
    "id": "keywords",
    "kind": "text",
    "label": {
      "en": "Keywords",
      "zh": "关键词"
    },
    "defaultValue": "browser tools, privacy, offline"
  },
  {
    "id": "tone",
    "kind": "text",
    "label": {
      "en": "Tone",
      "zh": "语气"
    },
    "defaultValue": "clear and factual"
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
    filename: "omnitools-product-description-prompt.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
