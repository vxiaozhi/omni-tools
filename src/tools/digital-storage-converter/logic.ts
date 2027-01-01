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
    "defaultValue": "mb",
    "options": [
      {
        "value": "bit",
        "label": {
          "en": "Bit",
          "zh": "比特"
        }
      },
      {
        "value": "byte",
        "label": {
          "en": "Byte",
          "zh": "字节"
        }
      },
      {
        "value": "kb",
        "label": {
          "en": "Kilobyte (1000)",
          "zh": "千字节（1000）"
        }
      },
      {
        "value": "kib",
        "label": {
          "en": "Kibibyte (1024)",
          "zh": "KiB"
        }
      },
      {
        "value": "mb",
        "label": {
          "en": "Megabyte (1M)",
          "zh": "兆字节（1000²）"
        }
      },
      {
        "value": "mib",
        "label": {
          "en": "Mebibyte",
          "zh": "MiB"
        }
      },
      {
        "value": "gb",
        "label": {
          "en": "Gigabyte",
          "zh": "GB"
        }
      },
      {
        "value": "gib",
        "label": {
          "en": "Gibibyte",
          "zh": "GiB"
        }
      },
      {
        "value": "tb",
        "label": {
          "en": "Terabyte",
          "zh": "TB"
        }
      },
      {
        "value": "tib",
        "label": {
          "en": "Tebibyte",
          "zh": "TiB"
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
    "defaultValue": "mib",
    "options": [
      {
        "value": "bit",
        "label": {
          "en": "Bit",
          "zh": "比特"
        }
      },
      {
        "value": "byte",
        "label": {
          "en": "Byte",
          "zh": "字节"
        }
      },
      {
        "value": "kb",
        "label": {
          "en": "Kilobyte (1000)",
          "zh": "千字节（1000）"
        }
      },
      {
        "value": "kib",
        "label": {
          "en": "Kibibyte (1024)",
          "zh": "KiB"
        }
      },
      {
        "value": "mb",
        "label": {
          "en": "Megabyte (1M)",
          "zh": "兆字节（1000²）"
        }
      },
      {
        "value": "mib",
        "label": {
          "en": "Mebibyte",
          "zh": "MiB"
        }
      },
      {
        "value": "gb",
        "label": {
          "en": "Gigabyte",
          "zh": "GB"
        }
      },
      {
        "value": "gib",
        "label": {
          "en": "Gibibyte",
          "zh": "GiB"
        }
      },
      {
        "value": "tb",
        "label": {
          "en": "Terabyte",
          "zh": "TB"
        }
      },
      {
        "value": "tib",
        "label": {
          "en": "Tebibyte",
          "zh": "TiB"
        }
      }
    ]
  }
];
const config = {
  "units": [
    {
      "id": "bit",
      "label": {
        "en": "Bit",
        "zh": "比特"
      },
      "factor": 0.125,
      "symbol": "b"
    },
    {
      "id": "byte",
      "label": {
        "en": "Byte",
        "zh": "字节"
      },
      "factor": 1,
      "symbol": "B"
    },
    {
      "id": "kb",
      "label": {
        "en": "Kilobyte (1000)",
        "zh": "千字节（1000）"
      },
      "factor": 1000,
      "symbol": "kB"
    },
    {
      "id": "kib",
      "label": {
        "en": "Kibibyte (1024)",
        "zh": "KiB"
      },
      "factor": 1024,
      "symbol": "KiB"
    },
    {
      "id": "mb",
      "label": {
        "en": "Megabyte (1M)",
        "zh": "兆字节（1000²）"
      },
      "factor": 1000000,
      "symbol": "MB"
    },
    {
      "id": "mib",
      "label": {
        "en": "Mebibyte",
        "zh": "MiB"
      },
      "factor": 1048576,
      "symbol": "MiB"
    },
    {
      "id": "gb",
      "label": {
        "en": "Gigabyte",
        "zh": "GB"
      },
      "factor": 1000000000,
      "symbol": "GB"
    },
    {
      "id": "gib",
      "label": {
        "en": "Gibibyte",
        "zh": "GiB"
      },
      "factor": 1073741824,
      "symbol": "GiB"
    },
    {
      "id": "tb",
      "label": {
        "en": "Terabyte",
        "zh": "TB"
      },
      "factor": 1000000000000,
      "symbol": "TB"
    },
    {
      "id": "tib",
      "label": {
        "en": "Tebibyte",
        "zh": "TiB"
      },
      "factor": 1099511627776,
      "symbol": "TiB"
    }
  ]
};
const runner = createUnitRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-digital-storage-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
