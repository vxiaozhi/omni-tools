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
    "defaultValue": "first line\nsecond line"
  },
  {
    "id": "start",
    "kind": "number",
    "label": {
      "en": "Start at",
      "zh": "起始编号"
    },
    "defaultValue": 1,
    "min": 0,
    "max": 1000000,
    "step": 1
  },
  {
    "id": "separator",
    "kind": "text",
    "label": {
      "en": "Separator",
      "zh": "分隔符"
    },
    "defaultValue": ". "
  },
  {
    "id": "padding",
    "kind": "number",
    "label": {
      "en": "Zero padding",
      "zh": "补零位数"
    },
    "defaultValue": 0,
    "min": 0,
    "max": 12,
    "step": 1
  }
];
const config = {
  "operation": "number-lines"
};
const runner = createTextRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-code-line-numberer.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
