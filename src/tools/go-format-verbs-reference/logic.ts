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
      "en": "Verb",
      "zh": "占位符"
    },
    {
      "en": "Purpose",
      "zh": "用途"
    }
  ],
  "rows": [
    [
      "%v",
      "Default representation"
    ],
    [
      "%+v",
      "Struct with field names"
    ],
    [
      "%#v",
      "Go-syntax representation"
    ],
    [
      "%T",
      "Type"
    ],
    [
      "%q",
      "Quoted string or character"
    ],
    [
      "%d",
      "Decimal integer"
    ],
    [
      "%x / %X",
      "Hexadecimal"
    ],
    [
      "%f",
      "Floating point"
    ],
    [
      "%t",
      "Boolean"
    ],
    [
      "%p",
      "Pointer address"
    ],
    [
      "%w",
      "Wrap an error with fmt.Errorf"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-go-format-verbs-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
