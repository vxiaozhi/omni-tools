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
      "en": "Port",
      "zh": "端口"
    },
    {
      "en": "Protocol",
      "zh": "协议"
    },
    {
      "en": "Service",
      "zh": "服务"
    }
  ],
  "rows": [
    [
      "20/21",
      "TCP",
      "FTP data/control"
    ],
    [
      "22",
      "TCP",
      "SSH"
    ],
    [
      "25",
      "TCP",
      "SMTP"
    ],
    [
      "53",
      "TCP/UDP",
      "DNS"
    ],
    [
      "67/68",
      "UDP",
      "DHCP"
    ],
    [
      "80",
      "TCP",
      "HTTP"
    ],
    [
      "110",
      "TCP",
      "POP3"
    ],
    [
      "123",
      "UDP",
      "NTP"
    ],
    [
      "143",
      "TCP",
      "IMAP"
    ],
    [
      "443",
      "TCP",
      "HTTPS"
    ],
    [
      "445",
      "TCP",
      "SMB"
    ],
    [
      "465",
      "TCP",
      "SMTPS"
    ],
    [
      "587",
      "TCP",
      "SMTP submission"
    ],
    [
      "993",
      "TCP",
      "IMAPS"
    ],
    [
      "995",
      "TCP",
      "POP3S"
    ],
    [
      "1433",
      "TCP",
      "Microsoft SQL Server"
    ],
    [
      "3306",
      "TCP",
      "MySQL"
    ],
    [
      "5432",
      "TCP",
      "PostgreSQL"
    ],
    [
      "6379",
      "TCP",
      "Redis"
    ],
    [
      "8080",
      "TCP",
      "HTTP alternate"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-common-network-ports-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
