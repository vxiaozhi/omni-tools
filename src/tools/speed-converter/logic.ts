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
    "defaultValue": "kph",
    "options": [
      {
        "value": "mps",
        "label": {
          "en": "Meters/second",
          "zh": "米/秒"
        }
      },
      {
        "value": "kph",
        "label": {
          "en": "Kilometers/hour",
          "zh": "千米/时"
        }
      },
      {
        "value": "mph",
        "label": {
          "en": "Miles/hour",
          "zh": "英里/时"
        }
      },
      {
        "value": "knot",
        "label": {
          "en": "Knot",
          "zh": "节"
        }
      },
      {
        "value": "fps",
        "label": {
          "en": "Feet/second",
          "zh": "英尺/秒"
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
    "defaultValue": "mph",
    "options": [
      {
        "value": "mps",
        "label": {
          "en": "Meters/second",
          "zh": "米/秒"
        }
      },
      {
        "value": "kph",
        "label": {
          "en": "Kilometers/hour",
          "zh": "千米/时"
        }
      },
      {
        "value": "mph",
        "label": {
          "en": "Miles/hour",
          "zh": "英里/时"
        }
      },
      {
        "value": "knot",
        "label": {
          "en": "Knot",
          "zh": "节"
        }
      },
      {
        "value": "fps",
        "label": {
          "en": "Feet/second",
          "zh": "英尺/秒"
        }
      }
    ]
  }
];
const config = {
  "units": [
    {
      "id": "mps",
      "label": {
        "en": "Meters/second",
        "zh": "米/秒"
      },
      "factor": 1,
      "symbol": "m/s"
    },
    {
      "id": "kph",
      "label": {
        "en": "Kilometers/hour",
        "zh": "千米/时"
      },
      "factor": 0.2777777778,
      "symbol": "km/h"
    },
    {
      "id": "mph",
      "label": {
        "en": "Miles/hour",
        "zh": "英里/时"
      },
      "factor": 0.44704,
      "symbol": "mph"
    },
    {
      "id": "knot",
      "label": {
        "en": "Knot",
        "zh": "节"
      },
      "factor": 0.5144444444,
      "symbol": "kn"
    },
    {
      "id": "fps",
      "label": {
        "en": "Feet/second",
        "zh": "英尺/秒"
      },
      "factor": 0.3048,
      "symbol": "ft/s"
    }
  ]
};
const runner = createUnitRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-speed-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
