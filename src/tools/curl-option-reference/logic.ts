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
      "en": "Option",
      "zh": "参数"
    },
    {
      "en": "Purpose",
      "zh": "用途"
    }
  ],
  "rows": [
    [
      "-X POST",
      "Set the HTTP method"
    ],
    [
      "-H 'Name: value'",
      "Add a request header"
    ],
    [
      "-d 'key=value'",
      "Send a request body"
    ],
    [
      "-F 'file=@path'",
      "Upload multipart data"
    ],
    [
      "-o output.bin",
      "Write response to a file"
    ],
    [
      "-L",
      "Follow redirects"
    ],
    [
      "-i",
      "Include response headers"
    ],
    [
      "-sS",
      "Quiet progress but show errors"
    ],
    [
      "--fail",
      "Return an error on HTTP failure"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-curl-option-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
