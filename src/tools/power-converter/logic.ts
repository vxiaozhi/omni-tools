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
    "defaultValue": "kw",
    "options": [
      {
        "value": "w",
        "label": {
          "en": "Watt",
          "zh": "瓦"
        }
      },
      {
        "value": "kw",
        "label": {
          "en": "Kilowatt",
          "zh": "千瓦"
        }
      },
      {
        "value": "hp",
        "label": {
          "en": "Mechanical horsepower",
          "zh": "机械马力"
        }
      },
      {
        "value": "btuh",
        "label": {
          "en": "BTU/hour",
          "zh": "BTU/时"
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
    "defaultValue": "hp",
    "options": [
      {
        "value": "w",
        "label": {
          "en": "Watt",
          "zh": "瓦"
        }
      },
      {
        "value": "kw",
        "label": {
          "en": "Kilowatt",
          "zh": "千瓦"
        }
      },
      {
        "value": "hp",
        "label": {
          "en": "Mechanical horsepower",
          "zh": "机械马力"
        }
      },
      {
        "value": "btuh",
        "label": {
          "en": "BTU/hour",
          "zh": "BTU/时"
        }
      }
    ]
  }
];
const config = {
  "units": [
    {
      "id": "w",
      "label": {
        "en": "Watt",
        "zh": "瓦"
      },
      "factor": 1,
      "symbol": "W"
    },
    {
      "id": "kw",
      "label": {
        "en": "Kilowatt",
        "zh": "千瓦"
      },
      "factor": 1000,
      "symbol": "kW"
    },
    {
      "id": "hp",
      "label": {
        "en": "Mechanical horsepower",
        "zh": "机械马力"
      },
      "factor": 745.699872,
      "symbol": "hp"
    },
    {
      "id": "btuh",
      "label": {
        "en": "BTU/hour",
        "zh": "BTU/时"
      },
      "factor": 0.29307107,
      "symbol": "BTU/h"
    }
  ]
};
const runner = createUnitRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-power-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
