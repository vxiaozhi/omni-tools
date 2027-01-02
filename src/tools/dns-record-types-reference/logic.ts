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
      "en": "Record",
      "zh": "记录"
    },
    {
      "en": "Purpose",
      "zh": "用途"
    }
  ],
  "rows": [
    [
      "A",
      "IPv4 address"
    ],
    [
      "AAAA",
      "IPv6 address"
    ],
    [
      "CNAME",
      "Canonical name alias"
    ],
    [
      "MX",
      "Mail exchange"
    ],
    [
      "NS",
      "Authoritative name server"
    ],
    [
      "TXT",
      "Arbitrary text metadata"
    ],
    [
      "SRV",
      "Service location"
    ],
    [
      "PTR",
      "Reverse DNS pointer"
    ],
    [
      "SOA",
      "Zone authority record"
    ],
    [
      "CAA",
      "Certificate authority authorization"
    ],
    [
      "TLSA",
      "TLS association"
    ],
    [
      "DS",
      "DNSSEC delegation signer"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-dns-record-types-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
