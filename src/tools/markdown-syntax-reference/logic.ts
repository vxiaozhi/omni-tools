import { createReferenceRunner } from "../_shared/auto/reference";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "query",
    "kind": "text",
    "label": {
      "en": "Search",
      "zh": "搜索"
    },
    "defaultValue": "",
    "placeholder": {
      "en": "Filter the reference table…",
      "zh": "筛选参考表…"
    }
  }
];
const config = {
  "headers": [
    {
      "en": "Feature",
      "zh": "功能"
    },
    {
      "en": "Syntax",
      "zh": "语法"
    }
  ],
  "rows": [
    [
      "Heading",
      "# Heading"
    ],
    [
      "Bold",
      "**bold**"
    ],
    [
      "Italic",
      "*italic*"
    ],
    [
      "Link",
      "[label](https://example.com)"
    ],
    [
      "Image",
      "![alt](image.png)"
    ],
    [
      "Code",
      "`code`"
    ],
    [
      "Fenced code",
      "```js ... ```"
    ],
    [
      "Task list",
      "- [x] done"
    ],
    [
      "Table",
      "| A | B |\\n|---|---|"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-markdown-syntax-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
