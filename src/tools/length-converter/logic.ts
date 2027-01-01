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
    "defaultValue": "m",
    "options": [
      {
        "value": "mm",
        "label": {
          "en": "Millimeter",
          "zh": "毫米"
        }
      },
      {
        "value": "cm",
        "label": {
          "en": "Centimeter",
          "zh": "厘米"
        }
      },
      {
        "value": "m",
        "label": {
          "en": "Meter",
          "zh": "米"
        }
      },
      {
        "value": "km",
        "label": {
          "en": "Kilometer",
          "zh": "千米"
        }
      },
      {
        "value": "in",
        "label": {
          "en": "Inch",
          "zh": "英寸"
        }
      },
      {
        "value": "ft",
        "label": {
          "en": "Foot",
          "zh": "英尺"
        }
      },
      {
        "value": "yd",
        "label": {
          "en": "Yard",
          "zh": "码"
        }
      },
      {
        "value": "mi",
        "label": {
          "en": "Mile",
          "zh": "英里"
        }
      },
      {
        "value": "nmi",
        "label": {
          "en": "Nautical mile",
          "zh": "海里"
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
    "defaultValue": "ft",
    "options": [
      {
        "value": "mm",
        "label": {
          "en": "Millimeter",
          "zh": "毫米"
        }
      },
      {
        "value": "cm",
        "label": {
          "en": "Centimeter",
          "zh": "厘米"
        }
      },
      {
        "value": "m",
        "label": {
          "en": "Meter",
          "zh": "米"
        }
      },
      {
        "value": "km",
        "label": {
          "en": "Kilometer",
          "zh": "千米"
        }
      },
      {
        "value": "in",
        "label": {
          "en": "Inch",
          "zh": "英寸"
        }
      },
      {
        "value": "ft",
        "label": {
          "en": "Foot",
          "zh": "英尺"
        }
      },
      {
        "value": "yd",
        "label": {
          "en": "Yard",
          "zh": "码"
        }
      },
      {
        "value": "mi",
        "label": {
          "en": "Mile",
          "zh": "英里"
        }
      },
      {
        "value": "nmi",
        "label": {
          "en": "Nautical mile",
          "zh": "海里"
        }
      }
    ]
  }
];
const config = {
  "units": [
    {
      "id": "mm",
      "label": {
        "en": "Millimeter",
        "zh": "毫米"
      },
      "factor": 0.001,
      "symbol": "mm"
    },
    {
      "id": "cm",
      "label": {
        "en": "Centimeter",
        "zh": "厘米"
      },
      "factor": 0.01,
      "symbol": "cm"
    },
    {
      "id": "m",
      "label": {
        "en": "Meter",
        "zh": "米"
      },
      "factor": 1,
      "symbol": "m"
    },
    {
      "id": "km",
      "label": {
        "en": "Kilometer",
        "zh": "千米"
      },
      "factor": 1000,
      "symbol": "km"
    },
    {
      "id": "in",
      "label": {
        "en": "Inch",
        "zh": "英寸"
      },
      "factor": 0.0254,
      "symbol": "in"
    },
    {
      "id": "ft",
      "label": {
        "en": "Foot",
        "zh": "英尺"
      },
      "factor": 0.3048,
      "symbol": "ft"
    },
    {
      "id": "yd",
      "label": {
        "en": "Yard",
        "zh": "码"
      },
      "factor": 0.9144,
      "symbol": "yd"
    },
    {
      "id": "mi",
      "label": {
        "en": "Mile",
        "zh": "英里"
      },
      "factor": 1609.344,
      "symbol": "mi"
    },
    {
      "id": "nmi",
      "label": {
        "en": "Nautical mile",
        "zh": "海里"
      },
      "factor": 1852,
      "symbol": "nmi"
    }
  ]
};
const runner = createUnitRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-length-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
