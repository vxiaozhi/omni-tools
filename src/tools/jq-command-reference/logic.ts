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
      "en": "Filter",
      "zh": "过滤器"
    },
    {
      "en": "Purpose",
      "zh": "用途"
    }
  ],
  "rows": [
    [
      ".",
      "Identity filter"
    ],
    [
      ".name",
      "Read an object field"
    ],
    [
      ".[0]",
      "Read an array item"
    ],
    [
      ".[] ",
      "Iterate array values"
    ],
    [
      "select(.active)",
      "Keep matching objects"
    ],
    [
      "map(.id)",
      "Transform every item"
    ],
    [
      "group_by(.team)",
      "Group items by key"
    ],
    [
      "reduce .[] as $x (0; . + $x)",
      "Fold values into a total"
    ],
    [
      "keys",
      "Object keys or array indexes"
    ],
    [
      "to_entries",
      "Convert objects to key/value pairs"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-jq-command-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
