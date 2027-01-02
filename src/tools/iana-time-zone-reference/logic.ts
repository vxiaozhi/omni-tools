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
      "en": "Time zone",
      "zh": "时区"
    },
    {
      "en": "Typical offset",
      "zh": "常见偏移"
    },
    {
      "en": "Region",
      "zh": "区域"
    }
  ],
  "rows": [
    [
      "UTC",
      "+00:00",
      "Coordinated Universal Time"
    ],
    [
      "Asia/Shanghai",
      "+08:00",
      "China"
    ],
    [
      "Asia/Tokyo",
      "+09:00",
      "Japan"
    ],
    [
      "Asia/Singapore",
      "+08:00",
      "Singapore"
    ],
    [
      "Asia/Kolkata",
      "+05:30",
      "India"
    ],
    [
      "Europe/London",
      "+00:00 / +01:00",
      "United Kingdom"
    ],
    [
      "Europe/Berlin",
      "+01:00 / +02:00",
      "Central Europe"
    ],
    [
      "America/New_York",
      "-05:00 / -04:00",
      "US Eastern"
    ],
    [
      "America/Chicago",
      "-06:00 / -05:00",
      "US Central"
    ],
    [
      "America/Denver",
      "-07:00 / -06:00",
      "US Mountain"
    ],
    [
      "America/Los_Angeles",
      "-08:00 / -07:00",
      "US Pacific"
    ],
    [
      "Australia/Sydney",
      "+10:00 / +11:00",
      "Australia Eastern"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-iana-time-zone-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
