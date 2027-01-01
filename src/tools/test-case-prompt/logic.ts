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
    "defaultValue": "Generate unit and browser test cases for {{feature}}.\n\nInputs: {{inputs}}\nRisks: {{risks}}\nTest stack: {{stack}}\n\nCover normal behavior, boundaries, invalid input, and regression risk. Return test names and concrete assertions."
  },
  {
    "id": "feature",
    "kind": "text",
    "label": {
      "en": "Feature",
      "zh": "功能"
    },
    "defaultValue": "unit converter"
  },
  {
    "id": "inputs",
    "kind": "text",
    "label": {
      "en": "Inputs",
      "zh": "输入"
    },
    "defaultValue": "value, source unit, target unit"
  },
  {
    "id": "risks",
    "kind": "text",
    "label": {
      "en": "Risks",
      "zh": "风险"
    },
    "defaultValue": "negative values and very large values"
  },
  {
    "id": "stack",
    "kind": "text",
    "label": {
      "en": "Test stack",
      "zh": "测试栈"
    },
    "defaultValue": "Vitest and Playwright"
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
    filename: "omnitools-test-case-prompt.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
