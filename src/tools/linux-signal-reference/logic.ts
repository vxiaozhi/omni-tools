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
      "en": "Signal",
      "zh": "信号"
    },
    {
      "en": "Number",
      "zh": "编号"
    },
    {
      "en": "Meaning",
      "zh": "含义"
    }
  ],
  "rows": [
    [
      "SIGHUP",
      "1",
      "Terminal hangup or configuration reload"
    ],
    [
      "SIGINT",
      "2",
      "Interactive interrupt"
    ],
    [
      "SIGQUIT",
      "3",
      "Quit and dump core"
    ],
    [
      "SIGKILL",
      "9",
      "Forced termination; cannot be caught"
    ],
    [
      "SIGTERM",
      "15",
      "Graceful termination request"
    ],
    [
      "SIGSTOP",
      "19",
      "Pause a process"
    ],
    [
      "SIGCONT",
      "18",
      "Continue a paused process"
    ],
    [
      "SIGUSR1",
      "10",
      "Application-defined signal"
    ],
    [
      "SIGUSR2",
      "12",
      "Second application-defined signal"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-linux-signal-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
