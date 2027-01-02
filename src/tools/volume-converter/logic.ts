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
    "defaultValue": "l",
    "options": [
      {
        "value": "ml",
        "label": {
          "en": "Milliliter",
          "zh": "毫升"
        }
      },
      {
        "value": "l",
        "label": {
          "en": "Liter",
          "zh": "升"
        }
      },
      {
        "value": "m3",
        "label": {
          "en": "Cubic meter",
          "zh": "立方米"
        }
      },
      {
        "value": "tsp",
        "label": {
          "en": "US teaspoon",
          "zh": "美制茶匙"
        }
      },
      {
        "value": "tbsp",
        "label": {
          "en": "US tablespoon",
          "zh": "美制汤匙"
        }
      },
      {
        "value": "cup",
        "label": {
          "en": "US cup",
          "zh": "美制杯"
        }
      },
      {
        "value": "gal",
        "label": {
          "en": "US gallon",
          "zh": "美制加仑"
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
    "defaultValue": "gal",
    "options": [
      {
        "value": "ml",
        "label": {
          "en": "Milliliter",
          "zh": "毫升"
        }
      },
      {
        "value": "l",
        "label": {
          "en": "Liter",
          "zh": "升"
        }
      },
      {
        "value": "m3",
        "label": {
          "en": "Cubic meter",
          "zh": "立方米"
        }
      },
      {
        "value": "tsp",
        "label": {
          "en": "US teaspoon",
          "zh": "美制茶匙"
        }
      },
      {
        "value": "tbsp",
        "label": {
          "en": "US tablespoon",
          "zh": "美制汤匙"
        }
      },
      {
        "value": "cup",
        "label": {
          "en": "US cup",
          "zh": "美制杯"
        }
      },
      {
        "value": "gal",
        "label": {
          "en": "US gallon",
          "zh": "美制加仑"
        }
      }
    ]
  }
];
const config = {
  "units": [
    {
      "id": "ml",
      "label": {
        "en": "Milliliter",
        "zh": "毫升"
      },
      "factor": 0.000001,
      "symbol": "mL"
    },
    {
      "id": "l",
      "label": {
        "en": "Liter",
        "zh": "升"
      },
      "factor": 0.001,
      "symbol": "L"
    },
    {
      "id": "m3",
      "label": {
        "en": "Cubic meter",
        "zh": "立方米"
      },
      "factor": 1,
      "symbol": "m³"
    },
    {
      "id": "tsp",
      "label": {
        "en": "US teaspoon",
        "zh": "美制茶匙"
      },
      "factor": 0.00000492892159375,
      "symbol": "tsp"
    },
    {
      "id": "tbsp",
      "label": {
        "en": "US tablespoon",
        "zh": "美制汤匙"
      },
      "factor": 0.00001478676478125,
      "symbol": "tbsp"
    },
    {
      "id": "cup",
      "label": {
        "en": "US cup",
        "zh": "美制杯"
      },
      "factor": 0.0002365882365,
      "symbol": "cup"
    },
    {
      "id": "gal",
      "label": {
        "en": "US gallon",
        "zh": "美制加仑"
      },
      "factor": 0.003785411784,
      "symbol": "gal"
    }
  ]
};
const runner = createUnitRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-volume-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
