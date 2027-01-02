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
    "defaultValue": "Analyze this bug and propose the smallest verified fix.\n\nExpected: {{expected}}\nActual: {{actual}}\nSteps: {{steps}}\nEnvironment: {{environment}}\n\nIdentify likely causes, missing evidence, and the exact test to add."
  },
  {
    "id": "expected",
    "kind": "text",
    "label": {
      "en": "Expected",
      "zh": "预期"
    },
    "defaultValue": "The form saves valid input."
  },
  {
    "id": "actual",
    "kind": "text",
    "label": {
      "en": "Actual",
      "zh": "实际"
    },
    "defaultValue": "The form displays an error."
  },
  {
    "id": "steps",
    "kind": "textarea",
    "label": {
      "en": "Steps",
      "zh": "步骤"
    },
    "defaultValue": "1. Open the form\n2. Enter valid data\n3. Submit"
  },
  {
    "id": "environment",
    "kind": "text",
    "label": {
      "en": "Environment",
      "zh": "环境"
    },
    "defaultValue": "Chrome 130 on Linux"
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
    filename: "omnitools-bug-analysis-prompt.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
