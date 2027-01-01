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
      "--check",
      "Parse a script without executing"
    ],
    [
      "--test",
      "Run the built-in test runner"
    ],
    [
      "--watch",
      "Restart on file changes"
    ],
    [
      "--env-file=.env",
      "Load environment variables"
    ],
    [
      "--experimental-strip-types",
      "Run erasable TypeScript (version dependent)"
    ],
    [
      "--inspect",
      "Attach the debugger"
    ],
    [
      "-e",
      "Evaluate inline source"
    ],
    [
      "-p",
      "Print an evaluated expression"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-node-cli-option-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
