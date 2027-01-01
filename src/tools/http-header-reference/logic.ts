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
      "zh": "请求头"
    },
    {
      "en": "Use",
      "zh": "用途"
    }
  ],
  "rows": [
    [
      "Accept",
      "Response media types accepted by the client"
    ],
    [
      "Authorization",
      "Authentication credentials"
    ],
    [
      "Cache-Control",
      "Caching directives"
    ],
    [
      "Content-Type",
      "Representation media type"
    ],
    [
      "ETag",
      "Representation version identifier"
    ],
    [
      "If-None-Match",
      "Conditional cache validation"
    ],
    [
      "Origin",
      "Request origin for CORS and CSRF checks"
    ],
    [
      "Referer",
      "Previous document URL"
    ],
    [
      "User-Agent",
      "Client identification"
    ],
    [
      "Strict-Transport-Security",
      "Require HTTPS for future requests"
    ],
    [
      "Content-Security-Policy",
      "Restrict resource loading"
    ],
    [
      "Set-Cookie",
      "Set a cookie in a browser"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-http-header-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
