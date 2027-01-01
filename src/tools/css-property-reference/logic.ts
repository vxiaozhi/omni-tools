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
      "en": "Property",
      "zh": "属性"
    },
    {
      "en": "Example",
      "zh": "示例"
    }
  ],
  "rows": [
    [
      "display",
      "display: grid"
    ],
    [
      "position",
      "position: sticky"
    ],
    [
      "inset",
      "inset: 0 auto 0 0"
    ],
    [
      "z-index",
      "z-index: 10"
    ],
    [
      "container-type",
      "container-type: inline-size"
    ],
    [
      "aspect-ratio",
      "aspect-ratio: 16 / 9"
    ],
    [
      "clamp()",
      "font-size: clamp(1rem, 2vw, 2rem)"
    ],
    [
      "color-mix()",
      "color-mix(in srgb, red 30%, white)"
    ],
    [
      "backdrop-filter",
      "backdrop-filter: blur(12px)"
    ],
    [
      "scrollbar-gutter",
      "scrollbar-gutter: stable"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-css-property-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
