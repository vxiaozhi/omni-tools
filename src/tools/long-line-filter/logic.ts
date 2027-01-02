import { createTextRunner } from "../_shared/auto/text";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "input",
    "kind": "textarea",
    "label": {
      "en": "Input",
      "zh": "输入"
    },
    "defaultValue": "short\na medium length line\nan extremely long line of text"
  },
  {
    "id": "min",
    "kind": "number",
    "label": {
      "en": "Minimum length",
      "zh": "最小长度"
    },
    "defaultValue": 0,
    "min": 0,
    "max": 100000,
    "step": 1
  },
  {
    "id": "max",
    "kind": "number",
    "label": {
      "en": "Maximum length",
      "zh": "最大长度"
    },
    "defaultValue": 80,
    "min": 0,
    "max": 100000,
    "step": 1
  }
];
const config = {
  "operation": "line-length-filter"
};
const runner = createTextRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-long-line-filter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
