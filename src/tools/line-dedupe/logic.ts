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
    "defaultValue": "alpha\nbeta\nalpha\n42\n7"
  },
  {
    "id": "caseSensitive",
    "kind": "checkbox",
    "label": {
      "en": "Case sensitive",
      "zh": "区分大小写"
    },
    "defaultValue": true
  }
];
const config = {
  "operation": "dedupe-lines"
};
const runner = createTextRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-line-dedupe.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
