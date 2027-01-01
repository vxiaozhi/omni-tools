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
    "defaultValue": "uf",
    "options": [
      {
        "value": "f",
        "label": {
          "en": "Farad",
          "zh": "法拉"
        }
      },
      {
        "value": "mf",
        "label": {
          "en": "Millifarad",
          "zh": "毫法"
        }
      },
      {
        "value": "uf",
        "label": {
          "en": "Microfarad",
          "zh": "微法"
        }
      },
      {
        "value": "nf",
        "label": {
          "en": "Nanofarad",
          "zh": "纳法"
        }
      },
      {
        "value": "pf",
        "label": {
          "en": "Picofarad",
          "zh": "皮法"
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
    "defaultValue": "nf",
    "options": [
      {
        "value": "f",
        "label": {
          "en": "Farad",
          "zh": "法拉"
        }
      },
      {
        "value": "mf",
        "label": {
          "en": "Millifarad",
          "zh": "毫法"
        }
      },
      {
        "value": "uf",
        "label": {
          "en": "Microfarad",
          "zh": "微法"
        }
      },
      {
        "value": "nf",
        "label": {
          "en": "Nanofarad",
          "zh": "纳法"
        }
      },
      {
        "value": "pf",
        "label": {
          "en": "Picofarad",
          "zh": "皮法"
        }
      }
    ]
  }
];
const config = {
  "units": [
    {
      "id": "f",
      "label": {
        "en": "Farad",
        "zh": "法拉"
      },
      "factor": 1,
      "symbol": "F"
    },
    {
      "id": "mf",
      "label": {
        "en": "Millifarad",
        "zh": "毫法"
      },
      "factor": 0.001,
      "symbol": "mF"
    },
    {
      "id": "uf",
      "label": {
        "en": "Microfarad",
        "zh": "微法"
      },
      "factor": 0.000001,
      "symbol": "µF"
    },
    {
      "id": "nf",
      "label": {
        "en": "Nanofarad",
        "zh": "纳法"
      },
      "factor": 1e-9,
      "symbol": "nF"
    },
    {
      "id": "pf",
      "label": {
        "en": "Picofarad",
        "zh": "皮法"
      },
      "factor": 1e-12,
      "symbol": "pF"
    }
  ]
};
const runner = createUnitRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-capacitance-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
