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
      "en": "Token",
      "zh": "匹配"
    },
    {
      "en": "Meaning",
      "zh": "含义"
    }
  ],
  "rows": [
    [
      ".",
      "Any character except a line break"
    ],
    [
      "\\d",
      "A decimal digit"
    ],
    [
      "\\w",
      "A word character"
    ],
    [
      "\\s",
      "Whitespace"
    ],
    [
      "^",
      "Start of text or line"
    ],
    [
      "$",
      "End of text or line"
    ],
    [
      "*",
      "Zero or more"
    ],
    [
      "+",
      "One or more"
    ],
    [
      "?",
      "Optional"
    ],
    [
      "{m,n}",
      "Between m and n repetitions"
    ],
    [
      "[]",
      "Character class"
    ],
    [
      "()",
      "Capturing group"
    ],
    [
      "(?:)",
      "Non-capturing group"
    ],
    [
      "(?=)",
      "Lookahead"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-regex-token-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
