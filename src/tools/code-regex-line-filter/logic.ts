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
    "defaultValue": "const alpha = 1;\nlet beta = 2;\nconst gamma = 3;"
  },
  {
    "id": "term",
    "kind": "text",
    "label": {
      "en": "Pattern",
      "zh": "模式"
    },
    "defaultValue": "^const"
  },
  {
    "id": "mode",
    "kind": "select",
    "label": {
      "en": "Match mode",
      "zh": "匹配方式"
    },
    "defaultValue": "regex",
    "options": [
      {
        "value": "text",
        "label": {
          "en": "Plain text",
          "zh": "普通文本"
        }
      },
      {
        "value": "regex",
        "label": {
          "en": "Regular expression",
          "zh": "正则表达式"
        }
      }
    ]
  },
  {
    "id": "invert",
    "kind": "checkbox",
    "label": {
      "en": "Invert matches",
      "zh": "反向匹配"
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
    filename: "omnitools-code-regex-line-filter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
