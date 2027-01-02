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
      "cargo new name",
      "Create a project"
    ],
    [
      "cargo build",
      "Compile the current package"
    ],
    [
      "cargo run",
      "Build and run"
    ],
    [
      "cargo test",
      "Run tests"
    ],
    [
      "cargo fmt",
      "Format Rust source"
    ],
    [
      "cargo clippy -- -D warnings",
      "Run lints and deny warnings"
    ],
    [
      "cargo check",
      "Type-check without code generation"
    ],
    [
      "cargo tree",
      "Show the dependency tree"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-cargo-command-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
