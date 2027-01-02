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
    "defaultValue": "v",
    "options": [
      {
        "value": "v",
        "label": {
          "en": "Volt",
          "zh": "伏特"
        }
      },
      {
        "value": "mv",
        "label": {
          "en": "Millivolt",
          "zh": "毫伏"
        }
      },
      {
        "value": "kv",
        "label": {
          "en": "Kilovolt",
          "zh": "千伏"
        }
      },
      {
        "value": "megav",
        "label": {
          "en": "Megavolt",
          "zh": "兆伏"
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
    "defaultValue": "mv",
    "options": [
      {
        "value": "v",
        "label": {
          "en": "Volt",
          "zh": "伏特"
        }
      },
      {
        "value": "mv",
        "label": {
          "en": "Millivolt",
          "zh": "毫伏"
        }
      },
      {
        "value": "kv",
        "label": {
          "en": "Kilovolt",
          "zh": "千伏"
        }
      },
      {
        "value": "megav",
        "label": {
          "en": "Megavolt",
          "zh": "兆伏"
        }
      }
    ]
  }
];
const config = {
  "units": [
    {
      "id": "v",
      "label": {
        "en": "Volt",
        "zh": "伏特"
      },
      "factor": 1,
      "symbol": "V"
    },
    {
      "id": "mv",
      "label": {
        "en": "Millivolt",
        "zh": "毫伏"
      },
      "factor": 0.001,
      "symbol": "mV"
    },
    {
      "id": "kv",
      "label": {
        "en": "Kilovolt",
        "zh": "千伏"
      },
      "factor": 1000,
      "symbol": "kV"
    },
    {
      "id": "megav",
      "label": {
        "en": "Megavolt",
        "zh": "兆伏"
      },
      "factor": 1000000,
      "symbol": "MV"
    }
  ]
};
const runner = createUnitRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-voltage-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
