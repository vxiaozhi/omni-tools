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
    "defaultValue": "az",
    "options": [
      {
        "value": "az",
        "label": {
          "en": "A → Z",
          "zh": "A → Z"
        }
      },
      {
        "value": "za",
        "label": {
          "en": "Z → A",
          "zh": "Z → A"
        }
      },
      {
        "value": "length-asc",
        "label": {
          "en": "Short → long",
          "zh": "短 → 长"
        }
      },
      {
        "value": "length-desc",
        "label": {
          "en": "Long → short",
          "zh": "长 → 短"
        }
      },
      {
        "value": "az-numeric",
        "label": {
          "en": "Natural A → Z",
          "zh": "自然 A → Z"
        }
      },
      {
        "value": "za-numeric",
        "label": {
          "en": "Natural Z → A",
          "zh": "自然 Z → A"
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
  "operation": "sort-lines"
};
const runner = createTextRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-line-sort-alpha.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
