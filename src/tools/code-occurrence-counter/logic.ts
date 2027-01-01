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
    "defaultValue": "foo bar foo baz foo"
  },
  {
    "id": "term",
    "kind": "text",
    "label": {
      "en": "Text to count",
      "zh": "要统计的文本"
    },
    "defaultValue": "foo"
  },
  {
    "id": "caseSensitive",
    "kind": "checkbox",
    "label": {
      "en": "Case sensitive",
      "zh": "区分大小写"
    },
    "defaultValue": false
  }
];
const config = {
  "operation": "count-occurrences"
};
const runner = createTextRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-code-occurrence-counter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
