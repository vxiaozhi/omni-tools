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
    "defaultValue": "## Decision\n{{decision}}\n\n## Context\n{{context}}\n\n## Options considered\n- {{option1}}\n- {{option2}}\n\n## Consequences\n{{consequences}}\n\n## Review date\n{{reviewDate}}"
  },
  {
    "id": "decision",
    "kind": "text",
    "label": {
      "en": "Decision",
      "zh": "决策"
    },
    "defaultValue": "Use a shared tool runtime"
  },
  {
    "id": "context",
    "kind": "text",
    "label": {
      "en": "Context",
      "zh": "背景"
    },
    "defaultValue": "Multiple tools repeat the same form logic."
  },
  {
    "id": "option1",
    "kind": "text",
    "label": {
      "en": "Option 1",
      "zh": "方案 1"
    },
    "defaultValue": "Duplicate independent UI"
  },
  {
    "id": "option2",
    "kind": "text",
    "label": {
      "en": "Option 2",
      "zh": "方案 2"
    },
    "defaultValue": "Share declarative engines"
  },
  {
    "id": "consequences",
    "kind": "text",
    "label": {
      "en": "Consequences",
      "zh": "后果"
    },
    "defaultValue": "Smaller bundles and consistent tests."
  },
  {
    "id": "reviewDate",
    "kind": "date",
    "label": {
      "en": "Review date",
      "zh": "复查日期"
    },
    "defaultValue": "2027-02-01"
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
    filename: "omnitools-decision-log-template.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
