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
    "defaultValue": "### Severity\n{{severity}}\n\n### Impact\n{{impact}}\n\n### Reproduction\n1. {{step1}}\n2. {{step2}}\n\n### Suspected area\n{{area}}\n\n### Next action\n{{action}}"
  },
  {
    "id": "severity",
    "kind": "text",
    "label": {
      "en": "Severity",
      "zh": "严重程度"
    },
    "defaultValue": "Medium"
  },
  {
    "id": "impact",
    "kind": "text",
    "label": {
      "en": "Impact",
      "zh": "影响"
    },
    "defaultValue": "Affected users see an incorrect result."
  },
  {
    "id": "step1",
    "kind": "text",
    "label": {
      "en": "Step 1",
      "zh": "步骤 1"
    },
    "defaultValue": "Open the tool"
  },
  {
    "id": "step2",
    "kind": "text",
    "label": {
      "en": "Step 2",
      "zh": "步骤 2"
    },
    "defaultValue": "Enter the failing input"
  },
  {
    "id": "area",
    "kind": "text",
    "label": {
      "en": "Area",
      "zh": "模块"
    },
    "defaultValue": "input validation"
  },
  {
    "id": "action",
    "kind": "text",
    "label": {
      "en": "Next action",
      "zh": "下一步"
    },
    "defaultValue": "Add a focused regression test"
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
    filename: "omnitools-bug-triage-template.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
