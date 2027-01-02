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
    "id": "mode",
    "kind": "select",
    "label": {
      "en": "Sort order",
      "zh": "排序方式"
    },
    "defaultValue": "az-numeric",
    "options": [
      {
        "value": "az-numeric",
        "label": {
          "en": "Small → large",
          "zh": "小 → 大"
        }
      },
      {
        "value": "za-numeric",
        "label": {
          "en": "Large → small",
          "zh": "大 → 小"
        }
      }
    ]
  },
  {
    "id": "unique",
    "kind": "checkbox",
    "label": {
      "en": "Remove duplicates",
      "zh": "去除重复项"
    },
    "defaultValue": false
  }
];
const config = {
  "operation": "sort-lines"
};
const runner = createTextRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-line-sort-numeric.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
