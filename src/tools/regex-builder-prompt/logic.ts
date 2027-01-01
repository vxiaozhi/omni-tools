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
    "defaultValue": "Create a {{flavor}} regular expression that matches {{target}} and rejects {{rejects}}.\n\nExamples to match:\n{{matches}}\nExamples to reject:\n{{rejectsExamples}}\n\nExplain each group and flag, then provide test cases."
  },
  {
    "id": "flavor",
    "kind": "text",
    "label": {
      "en": "Regex flavor",
      "zh": "正则引擎"
    },
    "defaultValue": "JavaScript Unicode"
  },
  {
    "id": "target",
    "kind": "text",
    "label": {
      "en": "Target",
      "zh": "匹配目标"
    },
    "defaultValue": "semantic version strings"
  },
  {
    "id": "rejects",
    "kind": "text",
    "label": {
      "en": "Reject",
      "zh": "排除"
    },
    "defaultValue": "incomplete versions"
  },
  {
    "id": "matches",
    "kind": "textarea",
    "label": {
      "en": "Positive examples",
      "zh": "正例"
    },
    "defaultValue": "1.2.3\n2.0.0-beta.1"
  },
  {
    "id": "rejectsExamples",
    "kind": "textarea",
    "label": {
      "en": "Negative examples",
      "zh": "反例"
    },
    "defaultValue": "1.2\nv1.2.3"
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
    filename: "omnitools-regex-builder-prompt.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
