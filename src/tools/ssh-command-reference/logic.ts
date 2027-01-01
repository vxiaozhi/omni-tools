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
      "ssh user@host",
      "Open a remote shell"
    ],
    [
      "ssh -p 2222 user@host",
      "Use a custom port"
    ],
    [
      "ssh -i key.pem user@host",
      "Specify an identity file"
    ],
    [
      "ssh -L 8080:localhost:80 host",
      "Create a local port forward"
    ],
    [
      "ssh -R 9000:localhost:3000 host",
      "Create a remote port forward"
    ],
    [
      "ssh -D 1080 host",
      "Create a SOCKS proxy"
    ],
    [
      "ssh-keygen -t ed25519",
      "Generate an Ed25519 key"
    ],
    [
      "ssh -o BatchMode=yes host",
      "Disable password prompts"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-ssh-command-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
