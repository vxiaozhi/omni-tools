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
    "defaultValue": "## Expected\n\n{{expected}}\n\n## Actual\n\n{{actual}}\n\n## Steps\n\n1. {{step1}}\n2. {{step2}}\n3. {{step3}}\n\n## Environment\n\n{{environment}}"
  },
  {
    "id": "expected",
    "kind": "textarea",
    "label": {
      "en": "Expected behavior",
      "zh": "预期行为"
    },
    "defaultValue": "The operation completes successfully."
  },
  {
    "id": "actual",
    "kind": "textarea",
    "label": {
      "en": "Actual behavior",
      "zh": "实际行为"
    },
    "defaultValue": "The operation returns an error."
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
    "defaultValue": "Enter valid input"
  },
  {
    "id": "step3",
    "kind": "text",
    "label": {
      "en": "Step 3",
      "zh": "步骤 3"
    },
    "defaultValue": "Submit the form"
  },
  {
    "id": "environment",
    "kind": "text",
    "label": {
      "en": "Environment",
      "zh": "环境"
    },
    "defaultValue": "Browser: Chrome 130"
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
    filename: "omnitools-bug-issue-template.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
