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
    "defaultValue": "pas",
    "options": [
      {
        "value": "pas",
        "label": {
          "en": "Pascal-second",
          "zh": "帕·秒"
        }
      },
      {
        "value": "mpas",
        "label": {
          "en": "Millipascal-second",
          "zh": "毫帕·秒"
        }
      },
      {
        "value": "p",
        "label": {
          "en": "Poise",
          "zh": "泊"
        }
      },
      {
        "value": "cp",
        "label": {
          "en": "Centipoise",
          "zh": "厘泊"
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
    "defaultValue": "cp",
    "options": [
      {
        "value": "pas",
        "label": {
          "en": "Pascal-second",
          "zh": "帕·秒"
        }
      },
      {
        "value": "mpas",
        "label": {
          "en": "Millipascal-second",
          "zh": "毫帕·秒"
        }
      },
      {
        "value": "p",
        "label": {
          "en": "Poise",
          "zh": "泊"
        }
      },
      {
        "value": "cp",
        "label": {
          "en": "Centipoise",
          "zh": "厘泊"
        }
      }
    ]
  }
];
const config = {
  "units": [
    {
      "id": "pas",
      "label": {
        "en": "Pascal-second",
        "zh": "帕·秒"
      },
      "factor": 1,
      "symbol": "Pa·s"
    },
    {
      "id": "mpas",
      "label": {
        "en": "Millipascal-second",
        "zh": "毫帕·秒"
      },
      "factor": 0.001,
      "symbol": "mPa·s"
    },
    {
      "id": "p",
      "label": {
        "en": "Poise",
        "zh": "泊"
      },
      "factor": 0.1,
      "symbol": "P"
    },
    {
      "id": "cp",
      "label": {
        "en": "Centipoise",
        "zh": "厘泊"
      },
      "factor": 0.001,
      "symbol": "cP"
    }
  ]
};
const runner = createUnitRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-viscosity-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
