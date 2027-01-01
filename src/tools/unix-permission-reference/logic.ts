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
      "en": "Symbolic",
      "zh": "符号"
    },
    {
      "en": "Octal",
      "zh": "八进制"
    },
    {
      "en": "Meaning",
      "zh": "含义"
    }
  ],
  "rows": [
    [
      "rwx------",
      "700",
      "Owner can read, write, execute"
    ],
    [
      "rwxr-xr-x",
      "755",
      "Owner writes; everyone executes"
    ],
    [
      "rw-r--r--",
      "644",
      "Owner writes; everyone reads"
    ],
    [
      "rw-rw-r--",
      "664",
      "Owner and group write"
    ],
    [
      "rwxr-x---",
      "750",
      "Owner full; group execute"
    ],
    [
      "rw-------",
      "600",
      "Private read/write"
    ],
    [
      "r--r--r--",
      "444",
      "Read-only to everyone"
    ],
    [
      "rwxrwx---",
      "770",
      "Owner and group full access"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-unix-permission-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
