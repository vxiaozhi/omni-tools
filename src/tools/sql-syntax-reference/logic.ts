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
      "en": "Clause",
      "zh": "子句"
    },
    {
      "en": "Example",
      "zh": "示例"
    }
  ],
  "rows": [
    [
      "SELECT",
      "SELECT id, name FROM users;"
    ],
    [
      "WHERE",
      "WHERE status = 'active'"
    ],
    [
      "JOIN",
      "FROM a JOIN b ON a.id = b.a_id"
    ],
    [
      "GROUP BY",
      "GROUP BY category HAVING COUNT(*) > 1"
    ],
    [
      "ORDER BY",
      "ORDER BY created_at DESC"
    ],
    [
      "LIMIT",
      "LIMIT 50 OFFSET 100"
    ],
    [
      "WITH",
      "WITH recent AS (SELECT ...) SELECT * FROM recent"
    ],
    [
      "UPSERT",
      "INSERT ... ON CONFLICT (id) DO UPDATE ..."
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-sql-syntax-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
