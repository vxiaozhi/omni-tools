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
      "go test ./...",
      "Run all package tests"
    ],
    [
      "go test -race ./...",
      "Run tests with the race detector"
    ],
    [
      "go vet ./...",
      "Run static checks"
    ],
    [
      "go build ./...",
      "Build packages"
    ],
    [
      "go run .",
      "Build and run the main package"
    ],
    [
      "go mod tidy",
      "Update module requirements"
    ],
    [
      "go fmt ./...",
      "Format packages"
    ],
    [
      "go env",
      "Inspect Go environment"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-go-command-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
