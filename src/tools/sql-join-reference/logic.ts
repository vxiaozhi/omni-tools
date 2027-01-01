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
      "en": "Join",
      "zh": "连接"
    },
    {
      "en": "Result",
      "zh": "结果"
    }
  ],
  "rows": [
    [
      "INNER JOIN",
      "Rows matching in both tables"
    ],
    [
      "LEFT JOIN",
      "All left rows plus matches"
    ],
    [
      "RIGHT JOIN",
      "All right rows plus matches"
    ],
    [
      "FULL OUTER JOIN",
      "All rows from both sides"
    ],
    [
      "CROSS JOIN",
      "Cartesian product"
    ],
    [
      "LATERAL JOIN",
      "Correlated subquery per row"
    ],
    [
      "SELF JOIN",
      "Join a table to itself"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-sql-join-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
