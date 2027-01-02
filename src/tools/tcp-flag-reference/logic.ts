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
      "en": "Flag",
      "zh": "标志位"
    },
    {
      "en": "Meaning",
      "zh": "含义"
    }
  ],
  "rows": [
    [
      "SYN",
      "Synchronize sequence numbers"
    ],
    [
      "ACK",
      "Acknowledgment field is valid"
    ],
    [
      "FIN",
      "Sender has finished sending"
    ],
    [
      "RST",
      "Reset the connection"
    ],
    [
      "PSH",
      "Push buffered data"
    ],
    [
      "URG",
      "Urgent pointer is valid"
    ],
    [
      "ECE",
      "ECN echo"
    ],
    [
      "CWR",
      "Congestion window reduced"
    ],
    [
      "NS",
      "ECN nonce sum"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-tcp-flag-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
