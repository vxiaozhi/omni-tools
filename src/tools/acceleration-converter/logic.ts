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
    "defaultValue": "ms2",
    "options": [
      {
        "value": "ms2",
        "label": {
          "en": "m/s²",
          "zh": "米/秒²"
        }
      },
      {
        "value": "fts2",
        "label": {
          "en": "ft/s²",
          "zh": "英尺/秒²"
        }
      },
      {
        "value": "g",
        "label": {
          "en": "Standard gravity",
          "zh": "标准重力"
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
    "defaultValue": "fts2",
    "options": [
      {
        "value": "ms2",
        "label": {
          "en": "m/s²",
          "zh": "米/秒²"
        }
      },
      {
        "value": "fts2",
        "label": {
          "en": "ft/s²",
          "zh": "英尺/秒²"
        }
      },
      {
        "value": "g",
        "label": {
          "en": "Standard gravity",
          "zh": "标准重力"
        }
      }
    ]
  }
];
const config = {
  "units": [
    {
      "id": "ms2",
      "label": {
        "en": "m/s²",
        "zh": "米/秒²"
      },
      "factor": 1,
      "symbol": "m/s²"
    },
    {
      "id": "fts2",
      "label": {
        "en": "ft/s²",
        "zh": "英尺/秒²"
      },
      "factor": 0.3048,
      "symbol": "ft/s²"
    },
    {
      "id": "g",
      "label": {
        "en": "Standard gravity",
        "zh": "标准重力"
      },
      "factor": 9.80665,
      "symbol": "g"
    }
  ]
};
const runner = createUnitRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-acceleration-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
