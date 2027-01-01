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
    "defaultValue": "Return valid JSON only for this task: {{task}}.\n\nUse this shape:\n{{schema}}\n\nRules: {{rules}}"
  },
  {
    "id": "task",
    "kind": "textarea",
    "label": {
      "en": "Task",
      "zh": "任务"
    },
    "defaultValue": "Extract action items from meeting notes."
  },
  {
    "id": "schema",
    "kind": "textarea",
    "label": {
      "en": "JSON shape",
      "zh": "JSON 结构"
    },
    "defaultValue": "{\"items\":[{\"owner\":\"string\",\"action\":\"string\",\"due\":\"string\"}]}"
  },
  {
    "id": "rules",
    "kind": "text",
    "label": {
      "en": "Rules",
      "zh": "规则"
    },
    "defaultValue": "Do not include Markdown fences or commentary."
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
    filename: "omnitools-json-output-prompt.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
