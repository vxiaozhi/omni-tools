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
      "en": "Syntax",
      "zh": "语法"
    },
    {
      "en": "Meaning",
      "zh": "含义"
    }
  ],
  "rows": [
    [
      "(?=pattern)",
      "Positive lookahead"
    ],
    [
      "(?!pattern)",
      "Negative lookahead"
    ],
    [
      "(?<=pattern)",
      "Positive lookbehind"
    ],
    [
      "(?<!pattern)",
      "Negative lookbehind"
    ],
    [
      "(?>pattern)",
      "Atomic group (flavor dependent)"
    ],
    [
      "(?P<name>...)",
      "Named group (Python)"
    ],
    [
      "(?<name>...)",
      "Named group (JavaScript/.NET)"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-regex-lookaround-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
