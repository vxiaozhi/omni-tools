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
    "defaultValue": "s",
    "options": [
      {
        "value": "s",
        "label": {
          "en": "Siemens",
          "zh": "西门子"
        }
      },
      {
        "value": "ms",
        "label": {
          "en": "Millisiemens",
          "zh": "毫西门子"
        }
      },
      {
        "value": "us",
        "label": {
          "en": "Microsiemens",
          "zh": "微西门子"
        }
      },
      {
        "value": "mho",
        "label": {
          "en": "Mho",
          "zh": "姆欧"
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
    "defaultValue": "ms",
    "options": [
      {
        "value": "s",
        "label": {
          "en": "Siemens",
          "zh": "西门子"
        }
      },
      {
        "value": "ms",
        "label": {
          "en": "Millisiemens",
          "zh": "毫西门子"
        }
      },
      {
        "value": "us",
        "label": {
          "en": "Microsiemens",
          "zh": "微西门子"
        }
      },
      {
        "value": "mho",
        "label": {
          "en": "Mho",
          "zh": "姆欧"
        }
      }
    ]
  }
];
const config = {
  "units": [
    {
      "id": "s",
      "label": {
        "en": "Siemens",
        "zh": "西门子"
      },
      "factor": 1,
      "symbol": "S"
    },
    {
      "id": "ms",
      "label": {
        "en": "Millisiemens",
        "zh": "毫西门子"
      },
      "factor": 0.001,
      "symbol": "mS"
    },
    {
      "id": "us",
      "label": {
        "en": "Microsiemens",
        "zh": "微西门子"
      },
      "factor": 0.000001,
      "symbol": "µS"
    },
    {
      "id": "mho",
      "label": {
        "en": "Mho",
        "zh": "姆欧"
      },
      "factor": 1,
      "symbol": "℧"
    }
  ]
};
const runner = createUnitRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-conductance-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
