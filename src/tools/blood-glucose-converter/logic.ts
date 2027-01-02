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
    "defaultValue": "mgdl",
    "options": [
      {
        "value": "mmol",
        "label": {
          "en": "mmol/L",
          "zh": "毫摩尔/升"
        }
      },
      {
        "value": "mgdl",
        "label": {
          "en": "mg/dL",
          "zh": "毫克/分升"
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
    "defaultValue": "mmol",
    "options": [
      {
        "value": "mmol",
        "label": {
          "en": "mmol/L",
          "zh": "毫摩尔/升"
        }
      },
      {
        "value": "mgdl",
        "label": {
          "en": "mg/dL",
          "zh": "毫克/分升"
        }
      }
    ]
  }
];
const config = {
  "units": [
    {
      "id": "mmol",
      "label": {
        "en": "mmol/L",
        "zh": "毫摩尔/升"
      },
      "factor": 18.0182,
      "symbol": "mmol/L"
    },
    {
      "id": "mgdl",
      "label": {
        "en": "mg/dL",
        "zh": "毫克/分升"
      },
      "factor": 1,
      "symbol": "mg/dL"
    }
  ]
};
const runner = createUnitRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-blood-glucose-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
