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
      "en": "Header",
      "zh": "响应头"
    },
    {
      "en": "Purpose",
      "zh": "用途"
    }
  ],
  "rows": [
    [
      "Content-Security-Policy",
      "Restrict scripts, styles, frames, and connections"
    ],
    [
      "Strict-Transport-Security",
      "Require HTTPS on future visits"
    ],
    [
      "X-Content-Type-Options: nosniff",
      "Prevent MIME sniffing"
    ],
    [
      "Referrer-Policy",
      "Limit referrer leakage"
    ],
    [
      "Permissions-Policy",
      "Restrict browser features"
    ],
    [
      "Cross-Origin-Opener-Policy",
      "Isolate browsing context groups"
    ],
    [
      "Frame-Ancestors (CSP)",
      "Control embedding in frames"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-web-security-header-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
