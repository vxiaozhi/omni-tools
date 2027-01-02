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
    "defaultValue": "apple\nbanana\napricot\nblueberry"
  },
  {
    "id": "term",
    "kind": "text",
    "label": {
      "en": "Search",
      "zh": "搜索"
    },
    "defaultValue": "^a"
  },
  {
    "id": "mode",
    "kind": "select",
    "label": {
      "en": "Mode",
      "zh": "模式"
    },
    "defaultValue": "regex",
    "options": [
      {
        "value": "text",
        "label": {
          "en": "Text",
          "zh": "文本"
        }
      },
      {
        "value": "regex",
        "label": {
          "en": "Regex",
          "zh": "正则"
        }
      }
    ]
  },
  {
    "id": "invert",
    "kind": "checkbox",
    "label": {
      "en": "Invert",
      "zh": "反向"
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
  "operation": "filter-lines"
};
const runner = createTextRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-text-line-filter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
