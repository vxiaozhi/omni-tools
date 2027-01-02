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
      "en": "Command",
      "zh": "命令"
    },
    {
      "en": "Purpose",
      "zh": "用途"
    }
  ],
  "rows": [
    [
      "set -euo pipefail",
      "Enable strict shell failure handling"
    ],
    [
      "find . -name '*.js'",
      "Find files by name"
    ],
    [
      "rg pattern",
      "Fast text search"
    ],
    [
      "xargs -0",
      "Read NUL-delimited arguments"
    ],
    [
      "tar -czf x.tgz dir",
      "Archive a directory"
    ],
    [
      "sha256sum file",
      "Hash a file"
    ],
    [
      "command -v tool",
      "Check whether a command exists"
    ],
    [
      "mktemp -d",
      "Create a temporary directory"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-bash-command-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
