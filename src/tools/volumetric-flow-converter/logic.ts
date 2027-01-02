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
    "defaultValue": "m3h",
    "options": [
      {
        "value": "m3s",
        "label": {
          "en": "m³/second",
          "zh": "m³/s"
        }
      },
      {
        "value": "ls",
        "label": {
          "en": "Liters/second",
          "zh": "L/s"
        }
      },
      {
        "value": "lmin",
        "label": {
          "en": "Liters/minute",
          "zh": "L/min"
        }
      },
      {
        "value": "m3h",
        "label": {
          "en": "m³/hour",
          "zh": "m³/h"
        }
      },
      {
        "value": "gpm",
        "label": {
          "en": "US gallons/minute",
          "zh": "加仑/分"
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
    "defaultValue": "gpm",
    "options": [
      {
        "value": "m3s",
        "label": {
          "en": "m³/second",
          "zh": "m³/s"
        }
      },
      {
        "value": "ls",
        "label": {
          "en": "Liters/second",
          "zh": "L/s"
        }
      },
      {
        "value": "lmin",
        "label": {
          "en": "Liters/minute",
          "zh": "L/min"
        }
      },
      {
        "value": "m3h",
        "label": {
          "en": "m³/hour",
          "zh": "m³/h"
        }
      },
      {
        "value": "gpm",
        "label": {
          "en": "US gallons/minute",
          "zh": "加仑/分"
        }
      }
    ]
  }
];
const config = {
  "units": [
    {
      "id": "m3s",
      "label": {
        "en": "m³/second",
        "zh": "m³/s"
      },
      "factor": 1,
      "symbol": "m³/s"
    },
    {
      "id": "ls",
      "label": {
        "en": "Liters/second",
        "zh": "L/s"
      },
      "factor": 0.001,
      "symbol": "L/s"
    },
    {
      "id": "lmin",
      "label": {
        "en": "Liters/minute",
        "zh": "L/min"
      },
      "factor": 0.000016666666666666667,
      "symbol": "L/min"
    },
    {
      "id": "m3h",
      "label": {
        "en": "m³/hour",
        "zh": "m³/h"
      },
      "factor": 0.0002777777777777778,
      "symbol": "m³/h"
    },
    {
      "id": "gpm",
      "label": {
        "en": "US gallons/minute",
        "zh": "加仑/分"
      },
      "factor": 0.0000630901964,
      "symbol": "gpm"
    }
  ]
};
const runner = createUnitRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-volumetric-flow-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
