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
    "defaultValue": "kohm",
    "options": [
      {
        "value": "ohm",
        "label": {
          "en": "Ohm",
          "zh": "欧姆"
        }
      },
      {
        "value": "kohm",
        "label": {
          "en": "Kilohm",
          "zh": "千欧"
        }
      },
      {
        "value": "mohm",
        "label": {
          "en": "Megohm",
          "zh": "兆欧"
        }
      },
      {
        "value": "gohm",
        "label": {
          "en": "Gigohm",
          "zh": "吉欧"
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
    "defaultValue": "ohm",
    "options": [
      {
        "value": "ohm",
        "label": {
          "en": "Ohm",
          "zh": "欧姆"
        }
      },
      {
        "value": "kohm",
        "label": {
          "en": "Kilohm",
          "zh": "千欧"
        }
      },
      {
        "value": "mohm",
        "label": {
          "en": "Megohm",
          "zh": "兆欧"
        }
      },
      {
        "value": "gohm",
        "label": {
          "en": "Gigohm",
          "zh": "吉欧"
        }
      }
    ]
  }
];
const config = {
  "units": [
    {
      "id": "ohm",
      "label": {
        "en": "Ohm",
        "zh": "欧姆"
      },
      "factor": 1,
      "symbol": "Ω"
    },
    {
      "id": "kohm",
      "label": {
        "en": "Kilohm",
        "zh": "千欧"
      },
      "factor": 1000,
      "symbol": "kΩ"
    },
    {
      "id": "mohm",
      "label": {
        "en": "Megohm",
        "zh": "兆欧"
      },
      "factor": 1000000,
      "symbol": "MΩ"
    },
    {
      "id": "gohm",
      "label": {
        "en": "Gigohm",
        "zh": "吉欧"
      },
      "factor": 1000000000,
      "symbol": "GΩ"
    }
  ]
};
const runner = createUnitRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-resistance-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
