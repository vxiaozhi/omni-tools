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
    "defaultValue": "lux",
    "options": [
      {
        "value": "lux",
        "label": {
          "en": "Lux",
          "zh": "勒克斯"
        }
      },
      {
        "value": "fc",
        "label": {
          "en": "Foot-candle",
          "zh": "英尺烛光"
        }
      },
      {
        "value": "phot",
        "label": {
          "en": "Phot",
          "zh": "辐透"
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
    "defaultValue": "fc",
    "options": [
      {
        "value": "lux",
        "label": {
          "en": "Lux",
          "zh": "勒克斯"
        }
      },
      {
        "value": "fc",
        "label": {
          "en": "Foot-candle",
          "zh": "英尺烛光"
        }
      },
      {
        "value": "phot",
        "label": {
          "en": "Phot",
          "zh": "辐透"
        }
      }
    ]
  }
];
const config = {
  "units": [
    {
      "id": "lux",
      "label": {
        "en": "Lux",
        "zh": "勒克斯"
      },
      "factor": 1,
      "symbol": "lx"
    },
    {
      "id": "fc",
      "label": {
        "en": "Foot-candle",
        "zh": "英尺烛光"
      },
      "factor": 10.7639104,
      "symbol": "fc"
    },
    {
      "id": "phot",
      "label": {
        "en": "Phot",
        "zh": "辐透"
      },
      "factor": 10000,
      "symbol": "ph"
    }
  ]
};
const runner = createUnitRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-illuminance-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
