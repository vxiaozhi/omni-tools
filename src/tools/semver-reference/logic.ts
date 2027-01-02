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
      "en": "Part",
      "zh": "部分"
    },
    {
      "en": "Rule",
      "zh": "规则"
    }
  ],
  "rows": [
    [
      "MAJOR",
      "Incompatible API changes"
    ],
    [
      "MINOR",
      "Backward-compatible features"
    ],
    [
      "PATCH",
      "Backward-compatible fixes"
    ],
    [
      "1.0.0-alpha.1",
      "Pre-release identifier"
    ],
    [
      "1.0.0+build.7",
      "Build metadata, ignored for precedence"
    ],
    [
      "^1.2.3",
      "Compatible with 1.x.x"
    ],
    [
      "~1.2.3",
      "Compatible with 1.2.x"
    ],
    [
      ">=1.2.0 <2.0.0",
      "Explicit range"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-semver-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
