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
      "en": "Level",
      "zh": "级别"
    },
    {
      "en": "Common behavior",
      "zh": "常见行为"
    }
  ],
  "rows": [
    [
      "READ UNCOMMITTED",
      "May see uncommitted rows"
    ],
    [
      "READ COMMITTED",
      "Prevents dirty reads"
    ],
    [
      "REPEATABLE READ",
      "Stable reads within a transaction"
    ],
    [
      "SERIALIZABLE",
      "Behaves as if transactions ran sequentially"
    ],
    [
      "MVCC",
      "Readers use a snapshot while writers create new versions"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-sql-isolation-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
