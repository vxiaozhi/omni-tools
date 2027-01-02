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
    "defaultValue": "m2",
    "options": [
      {
        "value": "mm2",
        "label": {
          "en": "Square millimeter",
          "zh": "平方毫米"
        }
      },
      {
        "value": "cm2",
        "label": {
          "en": "Square centimeter",
          "zh": "平方厘米"
        }
      },
      {
        "value": "m2",
        "label": {
          "en": "Square meter",
          "zh": "平方米"
        }
      },
      {
        "value": "km2",
        "label": {
          "en": "Square kilometer",
          "zh": "平方千米"
        }
      },
      {
        "value": "ha",
        "label": {
          "en": "Hectare",
          "zh": "公顷"
        }
      },
      {
        "value": "acre",
        "label": {
          "en": "Acre",
          "zh": "英亩"
        }
      },
      {
        "value": "ft2",
        "label": {
          "en": "Square foot",
          "zh": "平方英尺"
        }
      },
      {
        "value": "yd2",
        "label": {
          "en": "Square yard",
          "zh": "平方码"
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
    "defaultValue": "ft2",
    "options": [
      {
        "value": "mm2",
        "label": {
          "en": "Square millimeter",
          "zh": "平方毫米"
        }
      },
      {
        "value": "cm2",
        "label": {
          "en": "Square centimeter",
          "zh": "平方厘米"
        }
      },
      {
        "value": "m2",
        "label": {
          "en": "Square meter",
          "zh": "平方米"
        }
      },
      {
        "value": "km2",
        "label": {
          "en": "Square kilometer",
          "zh": "平方千米"
        }
      },
      {
        "value": "ha",
        "label": {
          "en": "Hectare",
          "zh": "公顷"
        }
      },
      {
        "value": "acre",
        "label": {
          "en": "Acre",
          "zh": "英亩"
        }
      },
      {
        "value": "ft2",
        "label": {
          "en": "Square foot",
          "zh": "平方英尺"
        }
      },
      {
        "value": "yd2",
        "label": {
          "en": "Square yard",
          "zh": "平方码"
        }
      }
    ]
  }
];
const config = {
  "units": [
    {
      "id": "mm2",
      "label": {
        "en": "Square millimeter",
        "zh": "平方毫米"
      },
      "factor": 0.000001,
      "symbol": "mm²"
    },
    {
      "id": "cm2",
      "label": {
        "en": "Square centimeter",
        "zh": "平方厘米"
      },
      "factor": 0.0001,
      "symbol": "cm²"
    },
    {
      "id": "m2",
      "label": {
        "en": "Square meter",
        "zh": "平方米"
      },
      "factor": 1,
      "symbol": "m²"
    },
    {
      "id": "km2",
      "label": {
        "en": "Square kilometer",
        "zh": "平方千米"
      },
      "factor": 1000000,
      "symbol": "km²"
    },
    {
      "id": "ha",
      "label": {
        "en": "Hectare",
        "zh": "公顷"
      },
      "factor": 10000,
      "symbol": "ha"
    },
    {
      "id": "acre",
      "label": {
        "en": "Acre",
        "zh": "英亩"
      },
      "factor": 4046.8564224,
      "symbol": "ac"
    },
    {
      "id": "ft2",
      "label": {
        "en": "Square foot",
        "zh": "平方英尺"
      },
      "factor": 0.09290304,
      "symbol": "ft²"
    },
    {
      "id": "yd2",
      "label": {
        "en": "Square yard",
        "zh": "平方码"
      },
      "factor": 0.83612736,
      "symbol": "yd²"
    }
  ]
};
const runner = createUnitRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-area-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
