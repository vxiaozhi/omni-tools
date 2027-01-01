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
      "en": "Element",
      "zh": "元素"
    },
    {
      "en": "Use",
      "zh": "用途"
    }
  ],
  "rows": [
    [
      "header",
      "Introductory content"
    ],
    [
      "nav",
      "Major navigation links"
    ],
    [
      "main",
      "Primary page content"
    ],
    [
      "section",
      "Thematic section with a heading"
    ],
    [
      "article",
      "Self-contained content"
    ],
    [
      "aside",
      "Complementary content"
    ],
    [
      "figure / figcaption",
      "Media with a caption"
    ],
    [
      "details / summary",
      "Disclosure widget"
    ],
    [
      "dialog",
      "Modal or non-modal dialog"
    ],
    [
      "time",
      "Machine-readable date or time"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-semantic-html-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
