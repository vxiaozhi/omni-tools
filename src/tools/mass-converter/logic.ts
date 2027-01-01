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
    "defaultValue": "kg",
    "options": [
      {
        "value": "mg",
        "label": {
          "en": "Milligram",
          "zh": "毫克"
        }
      },
      {
        "value": "g",
        "label": {
          "en": "Gram",
          "zh": "克"
        }
      },
      {
        "value": "kg",
        "label": {
          "en": "Kilogram",
          "zh": "千克"
        }
      },
      {
        "value": "t",
        "label": {
          "en": "Metric tonne",
          "zh": "公吨"
        }
      },
      {
        "value": "oz",
        "label": {
          "en": "Ounce",
          "zh": "盎司"
        }
      },
      {
        "value": "lb",
        "label": {
          "en": "Pound",
          "zh": "磅"
        }
      },
      {
        "value": "st",
        "label": {
          "en": "Stone",
          "zh": "英石"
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
    "defaultValue": "lb",
    "options": [
      {
        "value": "mg",
        "label": {
          "en": "Milligram",
          "zh": "毫克"
        }
      },
      {
        "value": "g",
        "label": {
          "en": "Gram",
          "zh": "克"
        }
      },
      {
        "value": "kg",
        "label": {
          "en": "Kilogram",
          "zh": "千克"
        }
      },
      {
        "value": "t",
        "label": {
          "en": "Metric tonne",
          "zh": "公吨"
        }
      },
      {
        "value": "oz",
        "label": {
          "en": "Ounce",
          "zh": "盎司"
        }
      },
      {
        "value": "lb",
        "label": {
          "en": "Pound",
          "zh": "磅"
        }
      },
      {
        "value": "st",
        "label": {
          "en": "Stone",
          "zh": "英石"
        }
      }
    ]
  }
];
const config = {
  "units": [
    {
      "id": "mg",
      "label": {
        "en": "Milligram",
        "zh": "毫克"
      },
      "factor": 0.000001,
      "symbol": "mg"
    },
    {
      "id": "g",
      "label": {
        "en": "Gram",
        "zh": "克"
      },
      "factor": 0.001,
      "symbol": "g"
    },
    {
      "id": "kg",
      "label": {
        "en": "Kilogram",
        "zh": "千克"
      },
      "factor": 1,
      "symbol": "kg"
    },
    {
      "id": "t",
      "label": {
        "en": "Metric tonne",
        "zh": "公吨"
      },
      "factor": 1000,
      "symbol": "t"
    },
    {
      "id": "oz",
      "label": {
        "en": "Ounce",
        "zh": "盎司"
      },
      "factor": 0.028349523125,
      "symbol": "oz"
    },
    {
      "id": "lb",
      "label": {
        "en": "Pound",
        "zh": "磅"
      },
      "factor": 0.45359237,
      "symbol": "lb"
    },
    {
      "id": "st",
      "label": {
        "en": "Stone",
        "zh": "英石"
      },
      "factor": 6.35029318,
      "symbol": "st"
    }
  ]
};
const runner = createUnitRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-mass-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
