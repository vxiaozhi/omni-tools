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
    "defaultValue": "## Problem\n\n{{problem}}\n\n## Proposed solution\n\n{{solution}}\n\n## Acceptance criteria\n\n- {{criterion1}}\n- {{criterion2}}\n- {{criterion3}}"
  },
  {
    "id": "problem",
    "kind": "textarea",
    "label": {
      "en": "Problem",
      "zh": "问题"
    },
    "defaultValue": "Users need to compare two values."
  },
  {
    "id": "solution",
    "kind": "textarea",
    "label": {
      "en": "Proposed solution",
      "zh": "建议方案"
    },
    "defaultValue": "Add a local comparison tool."
  },
  {
    "id": "criterion1",
    "kind": "text",
    "label": {
      "en": "Criterion 1",
      "zh": "验收标准 1"
    },
    "defaultValue": "Runs without network access"
  },
  {
    "id": "criterion2",
    "kind": "text",
    "label": {
      "en": "Criterion 2",
      "zh": "验收标准 2"
    },
    "defaultValue": "Supports bilingual UI"
  },
  {
    "id": "criterion3",
    "kind": "text",
    "label": {
      "en": "Criterion 3",
      "zh": "验收标准 3"
    },
    "defaultValue": "Includes unit tests"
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
    filename: "omnitools-feature-issue-template.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
