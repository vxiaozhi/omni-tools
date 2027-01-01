import { createUnitRunner } from "../_shared/auto/unit";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "value",
    "kind": "number",
    "label": {
      "en": "Value",
      "zh": "数值"
    },
    "defaultValue": 1,
    "step": "any"
  },
  {
    "id": "from",
    "kind": "select",
    "label": {
      "en": "From unit",
      "zh": "源单位"
    },
    "defaultValue": "mbps",
    "options": [
      {
        "value": "bps",
        "label": {
          "en": "Bits/second",
          "zh": "比特/秒"
        }
      },
      {
        "value": "kbps",
        "label": {
          "en": "Kilobits/second",
          "zh": "千比特/秒"
        }
      },
      {
        "value": "mbps",
        "label": {
          "en": "Megabits/second",
          "zh": "兆比特/秒"
        }
      },
      {
        "value": "gbps",
        "label": {
          "en": "Gigabits/second",
          "zh": "吉比特/秒"
        }
      },
      {
        "value": "mbs",
        "label": {
          "en": "Megabytes/second",
          "zh": "MB/s"
        }
      },
      {
        "value": "mibs",
        "label": {
          "en": "Mebibytes/second",
          "zh": "MiB/s"
        }
      }
    ]
  },
  {
    "id": "to",
    "kind": "select",
    "label": {
      "en": "To unit",
      "zh": "目标单位"
    },
    "defaultValue": "mbs",
    "options": [
      {
        "value": "bps",
        "label": {
          "en": "Bits/second",
          "zh": "比特/秒"
        }
      },
      {
        "value": "kbps",
        "label": {
          "en": "Kilobits/second",
          "zh": "千比特/秒"
        }
      },
      {
        "value": "mbps",
        "label": {
          "en": "Megabits/second",
          "zh": "兆比特/秒"
        }
      },
      {
        "value": "gbps",
        "label": {
          "en": "Gigabits/second",
          "zh": "吉比特/秒"
        }
      },
      {
        "value": "mbs",
        "label": {
          "en": "Megabytes/second",
          "zh": "MB/s"
        }
      },
      {
        "value": "mibs",
        "label": {
          "en": "Mebibytes/second",
          "zh": "MiB/s"
        }
      }
    ]
  }
];
const config = {
  "units": [
    {
      "id": "bps",
      "label": {
        "en": "Bits/second",
        "zh": "比特/秒"
      },
      "factor": 1,
      "symbol": "bps"
    },
    {
      "id": "kbps",
      "label": {
        "en": "Kilobits/second",
        "zh": "千比特/秒"
      },
      "factor": 1000,
      "symbol": "kbps"
    },
    {
      "id": "mbps",
      "label": {
        "en": "Megabits/second",
        "zh": "兆比特/秒"
      },
      "factor": 1000000,
      "symbol": "Mbps"
    },
    {
      "id": "gbps",
      "label": {
        "en": "Gigabits/second",
        "zh": "吉比特/秒"
      },
      "factor": 1000000000,
      "symbol": "Gbps"
    },
    {
      "id": "mbs",
      "label": {
        "en": "Megabytes/second",
        "zh": "MB/s"
      },
      "factor": 8000000,
      "symbol": "MB/s"
    },
    {
      "id": "mibs",
      "label": {
        "en": "Mebibytes/second",
        "zh": "MiB/s"
      },
      "factor": 8388608,
      "symbol": "MiB/s"
    }
  ]
};
const runner = createUnitRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-data-rate-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
