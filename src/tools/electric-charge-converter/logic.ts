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
    "defaultValue": "mah",
    "options": [
      {
        "value": "c",
        "label": {
          "en": "Coulomb",
          "zh": "库仑"
        }
      },
      {
        "value": "amin",
        "label": {
          "en": "Ampere-minute",
          "zh": "安·分"
        }
      },
      {
        "value": "ah",
        "label": {
          "en": "Ampere-hour",
          "zh": "安·时"
        }
      },
      {
        "value": "mah",
        "label": {
          "en": "Milliampere-hour",
          "zh": "毫安·时"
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
    "defaultValue": "ah",
    "options": [
      {
        "value": "c",
        "label": {
          "en": "Coulomb",
          "zh": "库仑"
        }
      },
      {
        "value": "amin",
        "label": {
          "en": "Ampere-minute",
          "zh": "安·分"
        }
      },
      {
        "value": "ah",
        "label": {
          "en": "Ampere-hour",
          "zh": "安·时"
        }
      },
      {
        "value": "mah",
        "label": {
          "en": "Milliampere-hour",
          "zh": "毫安·时"
        }
      }
    ]
  }
];
const config = {
  "units": [
    {
      "id": "c",
      "label": {
        "en": "Coulomb",
        "zh": "库仑"
      },
      "factor": 1,
      "symbol": "C"
    },
    {
      "id": "amin",
      "label": {
        "en": "Ampere-minute",
        "zh": "安·分"
      },
      "factor": 60,
      "symbol": "A·min"
    },
    {
      "id": "ah",
      "label": {
        "en": "Ampere-hour",
        "zh": "安·时"
      },
      "factor": 3600,
      "symbol": "Ah"
    },
    {
      "id": "mah",
      "label": {
        "en": "Milliampere-hour",
        "zh": "毫安·时"
      },
      "factor": 3.6,
      "symbol": "mAh"
    }
  ]
};
const runner = createUnitRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-electric-charge-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
