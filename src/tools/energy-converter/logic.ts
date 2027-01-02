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
    "defaultValue": "kcal",
    "options": [
      {
        "value": "j",
        "label": {
          "en": "Joule",
          "zh": "焦耳"
        }
      },
      {
        "value": "kj",
        "label": {
          "en": "Kilojoule",
          "zh": "千焦"
        }
      },
      {
        "value": "cal",
        "label": {
          "en": "Calorie",
          "zh": "卡"
        }
      },
      {
        "value": "kcal",
        "label": {
          "en": "Kilocalorie",
          "zh": "千卡"
        }
      },
      {
        "value": "wh",
        "label": {
          "en": "Watt-hour",
          "zh": "瓦时"
        }
      },
      {
        "value": "kwh",
        "label": {
          "en": "Kilowatt-hour",
          "zh": "千瓦时"
        }
      },
      {
        "value": "btu",
        "label": {
          "en": "BTU",
          "zh": "英热单位"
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
    "defaultValue": "kj",
    "options": [
      {
        "value": "j",
        "label": {
          "en": "Joule",
          "zh": "焦耳"
        }
      },
      {
        "value": "kj",
        "label": {
          "en": "Kilojoule",
          "zh": "千焦"
        }
      },
      {
        "value": "cal",
        "label": {
          "en": "Calorie",
          "zh": "卡"
        }
      },
      {
        "value": "kcal",
        "label": {
          "en": "Kilocalorie",
          "zh": "千卡"
        }
      },
      {
        "value": "wh",
        "label": {
          "en": "Watt-hour",
          "zh": "瓦时"
        }
      },
      {
        "value": "kwh",
        "label": {
          "en": "Kilowatt-hour",
          "zh": "千瓦时"
        }
      },
      {
        "value": "btu",
        "label": {
          "en": "BTU",
          "zh": "英热单位"
        }
      }
    ]
  }
];
const config = {
  "units": [
    {
      "id": "j",
      "label": {
        "en": "Joule",
        "zh": "焦耳"
      },
      "factor": 1,
      "symbol": "J"
    },
    {
      "id": "kj",
      "label": {
        "en": "Kilojoule",
        "zh": "千焦"
      },
      "factor": 1000,
      "symbol": "kJ"
    },
    {
      "id": "cal",
      "label": {
        "en": "Calorie",
        "zh": "卡"
      },
      "factor": 4.184,
      "symbol": "cal"
    },
    {
      "id": "kcal",
      "label": {
        "en": "Kilocalorie",
        "zh": "千卡"
      },
      "factor": 4184,
      "symbol": "kcal"
    },
    {
      "id": "wh",
      "label": {
        "en": "Watt-hour",
        "zh": "瓦时"
      },
      "factor": 3600,
      "symbol": "Wh"
    },
    {
      "id": "kwh",
      "label": {
        "en": "Kilowatt-hour",
        "zh": "千瓦时"
      },
      "factor": 3600000,
      "symbol": "kWh"
    },
    {
      "id": "btu",
      "label": {
        "en": "BTU",
        "zh": "英热单位"
      },
      "factor": 1055.05585,
      "symbol": "BTU"
    }
  ]
};
const runner = createUnitRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-energy-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
