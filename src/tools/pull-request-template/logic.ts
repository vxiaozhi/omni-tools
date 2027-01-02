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
    "defaultValue": "## Summary\n\n{{summary}}\n\n## Changes\n\n- {{change1}}\n- {{change2}}\n\n## Verification\n\n- [ ] `{{check1}}`\n- [ ] `{{check2}}`\n\n## Risks\n\n{{risks}}"
  },
  {
    "id": "summary",
    "kind": "textarea",
    "label": {
      "en": "Summary",
      "zh": "概述"
    },
    "defaultValue": "Describe the outcome."
  },
  {
    "id": "change1",
    "kind": "text",
    "label": {
      "en": "Change 1",
      "zh": "改动 1"
    },
    "defaultValue": "Update implementation"
  },
  {
    "id": "change2",
    "kind": "text",
    "label": {
      "en": "Change 2",
      "zh": "改动 2"
    },
    "defaultValue": "Add tests"
  },
  {
    "id": "check1",
    "kind": "text",
    "label": {
      "en": "Check 1",
      "zh": "检查 1"
    },
    "defaultValue": "npm test"
  },
  {
    "id": "check2",
    "kind": "text",
    "label": {
      "en": "Check 2",
      "zh": "检查 2"
    },
    "defaultValue": "npm run build"
  },
  {
    "id": "risks",
    "kind": "textarea",
    "label": {
      "en": "Risks",
      "zh": "风险"
    },
    "defaultValue": "Low risk."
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
    filename: "omnitools-pull-request-template.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
