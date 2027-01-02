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
    "defaultValue": "{{type}}({{scope}}): {{summary}}\n\n{{body}}\n\n{{footer}}"
  },
  {
    "id": "type",
    "kind": "select",
    "label": {
      "en": "Type",
      "zh": "类型"
    },
    "defaultValue": "feat",
    "options": [
      {
        "value": "feat",
        "label": {
          "en": "feat",
          "zh": "feat"
        }
      },
      {
        "value": "fix",
        "label": {
          "en": "fix",
          "zh": "fix"
        }
      },
      {
        "value": "docs",
        "label": {
          "en": "docs",
          "zh": "docs"
        }
      },
      {
        "value": "refactor",
        "label": {
          "en": "refactor",
          "zh": "refactor"
        }
      },
      {
        "value": "test",
        "label": {
          "en": "test",
          "zh": "test"
        }
      },
      {
        "value": "chore",
        "label": {
          "en": "chore",
          "zh": "chore"
        }
      }
    ]
  },
  {
    "id": "scope",
    "kind": "text",
    "label": {
      "en": "Scope",
      "zh": "作用域"
    },
    "defaultValue": "catalog"
  },
  {
    "id": "summary",
    "kind": "text",
    "label": {
      "en": "Summary",
      "zh": "摘要"
    },
    "defaultValue": "add tool reference"
  },
  {
    "id": "body",
    "kind": "textarea",
    "label": {
      "en": "Body",
      "zh": "正文"
    },
    "defaultValue": "Explain the motivation and behavior."
  },
  {
    "id": "footer",
    "kind": "text",
    "label": {
      "en": "Footer",
      "zh": "页脚"
    },
    "defaultValue": "Refs: VXIA-15"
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
    filename: "omnitools-conventional-commit-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
