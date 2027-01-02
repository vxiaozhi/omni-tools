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
      "en": "Symbol",
      "zh": "符号"
    },
    {
      "en": "Name",
      "zh": "名称"
    },
    {
      "en": "Typical use",
      "zh": "常见用途"
    }
  ],
  "rows": [
    [
      ".",
      "Period / full stop",
      "End a sentence or decimal"
    ],
    [
      ",",
      "Comma",
      "Separate list items"
    ],
    [
      "?",
      "Question mark",
      "Mark a question"
    ],
    [
      "!",
      "Exclamation mark",
      "Mark emphasis"
    ],
    [
      ":",
      "Colon",
      "Introduce a list or explanation"
    ],
    [
      ";",
      "Semicolon",
      "Join related clauses"
    ],
    [
      "()",
      "Parentheses",
      "Add a parenthetical phrase"
    ],
    [
      "[]",
      "Square brackets",
      "Add clarification or arrays"
    ],
    [
      "{}",
      "Braces",
      "Group code or sets"
    ],
    [
      "—",
      "Em dash",
      "Set off a strong aside"
    ],
    [
      "…",
      "Ellipsis",
      "Indicate omission"
    ],
    [
      "/",
      "Slash",
      "Separate alternatives or paths"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-punctuation-name-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
