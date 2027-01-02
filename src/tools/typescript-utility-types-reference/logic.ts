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
      "en": "Utility type",
      "zh": "工具类型"
    },
    {
      "en": "Result",
      "zh": "作用"
    }
  ],
  "rows": [
    [
      "Partial<T>",
      "All properties optional"
    ],
    [
      "Required<T>",
      "All properties required"
    ],
    [
      "Readonly<T>",
      "All properties readonly"
    ],
    [
      "Pick<T, K>",
      "Select properties"
    ],
    [
      "Omit<T, K>",
      "Remove properties"
    ],
    [
      "Record<K, T>",
      "Map keys to a value type"
    ],
    [
      "Exclude<T, U>",
      "Remove matching union members"
    ],
    [
      "Extract<T, U>",
      "Keep matching union members"
    ],
    [
      "ReturnType<F>",
      "Function return type"
    ],
    [
      "Awaited<T>",
      "Unwrap nested promises"
    ],
    [
      "NonNullable<T>",
      "Remove null and undefined"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-typescript-utility-types-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
