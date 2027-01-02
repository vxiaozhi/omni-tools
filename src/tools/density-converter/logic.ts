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
    "defaultValue": "gcm3",
    "options": [
      {
        "value": "kgm3",
        "label": {
          "en": "kg/m³",
          "zh": "千克/立方米"
        }
      },
      {
        "value": "gcm3",
        "label": {
          "en": "g/cm³",
          "zh": "克/立方厘米"
        }
      },
      {
        "value": "lbft3",
        "label": {
          "en": "lb/ft³",
          "zh": "磅/立方英尺"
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
    "defaultValue": "kgm3",
    "options": [
      {
        "value": "kgm3",
        "label": {
          "en": "kg/m³",
          "zh": "千克/立方米"
        }
      },
      {
        "value": "gcm3",
        "label": {
          "en": "g/cm³",
          "zh": "克/立方厘米"
        }
      },
      {
        "value": "lbft3",
        "label": {
          "en": "lb/ft³",
          "zh": "磅/立方英尺"
        }
      }
    ]
  }
];
const config = {
  "units": [
    {
      "id": "kgm3",
      "label": {
        "en": "kg/m³",
        "zh": "千克/立方米"
      },
      "factor": 1,
      "symbol": "kg/m³"
    },
    {
      "id": "gcm3",
      "label": {
        "en": "g/cm³",
        "zh": "克/立方厘米"
      },
      "factor": 1000,
      "symbol": "g/cm³"
    },
    {
      "id": "lbft3",
      "label": {
        "en": "lb/ft³",
        "zh": "磅/立方英尺"
      },
      "factor": 16.0184634,
      "symbol": "lb/ft³"
    }
  ]
};
const runner = createUnitRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-density-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
