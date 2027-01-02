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
      "en": "Metric",
      "zh": "指标"
    },
    {
      "en": "Meaning",
      "zh": "含义"
    },
    {
      "en": "Good target",
      "zh": "良好目标"
    }
  ],
  "rows": [
    [
      "LCP",
      "Largest Contentful Paint",
      "≤ 2.5 s"
    ],
    [
      "INP",
      "Interaction to Next Paint",
      "≤ 200 ms"
    ],
    [
      "CLS",
      "Cumulative Layout Shift",
      "≤ 0.1"
    ],
    [
      "TTFB",
      "Time to First Byte",
      "≤ 800 ms"
    ],
    [
      "TBT",
      "Total Blocking Time",
      "≤ 200 ms in lab tests"
    ],
    [
      "Bundle size",
      "Transferred JavaScript",
      "Keep critical path small"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-web-performance-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
