import { createTextRunner } from "../_shared/auto/text";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "input",
    "kind": "textarea",
    "label": {
      "en": "Text",
      "zh": "文本"
    },
    "defaultValue": "alpha beta alpha"
  },
  {
    "id": "find",
    "kind": "text",
    "label": {
      "en": "Find",
      "zh": "查找"
    },
    "defaultValue": "alpha"
  },
  {
    "id": "replacement",
    "kind": "text",
    "label": {
      "en": "Replace with",
      "zh": "替换为"
    },
    "defaultValue": "gamma"
  }
];
const config = {
  "operation": "replace"
};
const runner = createTextRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-literal-text-replacer.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
