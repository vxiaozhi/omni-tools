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
    "defaultValue": "kn",
    "options": [
      {
        "value": "n",
        "label": {
          "en": "Newton",
          "zh": "牛顿"
        }
      },
      {
        "value": "kn",
        "label": {
          "en": "Kilonewton",
          "zh": "千牛"
        }
      },
      {
        "value": "lbf",
        "label": {
          "en": "Pound-force",
          "zh": "磅力"
        }
      },
      {
        "value": "kgf",
        "label": {
          "en": "Kilogram-force",
          "zh": "千克力"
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
    "defaultValue": "lbf",
    "options": [
      {
        "value": "n",
        "label": {
          "en": "Newton",
          "zh": "牛顿"
        }
      },
      {
        "value": "kn",
        "label": {
          "en": "Kilonewton",
          "zh": "千牛"
        }
      },
      {
        "value": "lbf",
        "label": {
          "en": "Pound-force",
          "zh": "磅力"
        }
      },
      {
        "value": "kgf",
        "label": {
          "en": "Kilogram-force",
          "zh": "千克力"
        }
      }
    ]
  }
];
const config = {
  "units": [
    {
      "id": "n",
      "label": {
        "en": "Newton",
        "zh": "牛顿"
      },
      "factor": 1,
      "symbol": "N"
    },
    {
      "id": "kn",
      "label": {
        "en": "Kilonewton",
        "zh": "千牛"
      },
      "factor": 1000,
      "symbol": "kN"
    },
    {
      "id": "lbf",
      "label": {
        "en": "Pound-force",
        "zh": "磅力"
      },
      "factor": 4.448221615,
      "symbol": "lbf"
    },
    {
      "id": "kgf",
      "label": {
        "en": "Kilogram-force",
        "zh": "千克力"
      },
      "factor": 9.80665,
      "symbol": "kgf"
    }
  ]
};
const runner = createUnitRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-force-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
