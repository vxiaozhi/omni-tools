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
    "defaultValue": "mhz",
    "options": [
      {
        "value": "hz",
        "label": {
          "en": "Hertz",
          "zh": "赫兹"
        }
      },
      {
        "value": "khz",
        "label": {
          "en": "Kilohertz",
          "zh": "千赫"
        }
      },
      {
        "value": "mhz",
        "label": {
          "en": "Megahertz",
          "zh": "兆赫"
        }
      },
      {
        "value": "ghz",
        "label": {
          "en": "Gigahertz",
          "zh": "吉赫"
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
    "defaultValue": "ghz",
    "options": [
      {
        "value": "hz",
        "label": {
          "en": "Hertz",
          "zh": "赫兹"
        }
      },
      {
        "value": "khz",
        "label": {
          "en": "Kilohertz",
          "zh": "千赫"
        }
      },
      {
        "value": "mhz",
        "label": {
          "en": "Megahertz",
          "zh": "兆赫"
        }
      },
      {
        "value": "ghz",
        "label": {
          "en": "Gigahertz",
          "zh": "吉赫"
        }
      }
    ]
  }
];
const config = {
  "units": [
    {
      "id": "hz",
      "label": {
        "en": "Hertz",
        "zh": "赫兹"
      },
      "factor": 1,
      "symbol": "Hz"
    },
    {
      "id": "khz",
      "label": {
        "en": "Kilohertz",
        "zh": "千赫"
      },
      "factor": 1000,
      "symbol": "kHz"
    },
    {
      "id": "mhz",
      "label": {
        "en": "Megahertz",
        "zh": "兆赫"
      },
      "factor": 1000000,
      "symbol": "MHz"
    },
    {
      "id": "ghz",
      "label": {
        "en": "Gigahertz",
        "zh": "吉赫"
      },
      "factor": 1000000000,
      "symbol": "GHz"
    }
  ]
};
const runner = createUnitRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-frequency-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
