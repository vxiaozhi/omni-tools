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
    "defaultValue": "nm",
    "options": [
      {
        "value": "nm",
        "label": {
          "en": "Newton-meter",
          "zh": "牛·米"
        }
      },
      {
        "value": "knm",
        "label": {
          "en": "Kilonewton-meter",
          "zh": "千牛·米"
        }
      },
      {
        "value": "lbft",
        "label": {
          "en": "Pound-foot",
          "zh": "磅·英尺"
        }
      },
      {
        "value": "lbin",
        "label": {
          "en": "Pound-inch",
          "zh": "磅·英寸"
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
    "defaultValue": "lbft",
    "options": [
      {
        "value": "nm",
        "label": {
          "en": "Newton-meter",
          "zh": "牛·米"
        }
      },
      {
        "value": "knm",
        "label": {
          "en": "Kilonewton-meter",
          "zh": "千牛·米"
        }
      },
      {
        "value": "lbft",
        "label": {
          "en": "Pound-foot",
          "zh": "磅·英尺"
        }
      },
      {
        "value": "lbin",
        "label": {
          "en": "Pound-inch",
          "zh": "磅·英寸"
        }
      }
    ]
  }
];
const config = {
  "units": [
    {
      "id": "nm",
      "label": {
        "en": "Newton-meter",
        "zh": "牛·米"
      },
      "factor": 1,
      "symbol": "N·m"
    },
    {
      "id": "knm",
      "label": {
        "en": "Kilonewton-meter",
        "zh": "千牛·米"
      },
      "factor": 1000,
      "symbol": "kN·m"
    },
    {
      "id": "lbft",
      "label": {
        "en": "Pound-foot",
        "zh": "磅·英尺"
      },
      "factor": 1.355817948,
      "symbol": "lb·ft"
    },
    {
      "id": "lbin",
      "label": {
        "en": "Pound-inch",
        "zh": "磅·英寸"
      },
      "factor": 0.112984829,
      "symbol": "lb·in"
    }
  ]
};
const runner = createUnitRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-torque-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
