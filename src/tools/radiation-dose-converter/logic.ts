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
    "defaultValue": "mgy",
    "options": [
      {
        "value": "gy",
        "label": {
          "en": "Gray",
          "zh": "戈瑞"
        }
      },
      {
        "value": "mgy",
        "label": {
          "en": "Milligray",
          "zh": "毫戈瑞"
        }
      },
      {
        "value": "rad-d",
        "label": {
          "en": "Rad",
          "zh": "拉德"
        }
      },
      {
        "value": "sv",
        "label": {
          "en": "Sievert",
          "zh": "希沃特"
        }
      },
      {
        "value": "msv",
        "label": {
          "en": "Millisievert",
          "zh": "毫希沃特"
        }
      },
      {
        "value": "rem",
        "label": {
          "en": "Rem",
          "zh": "雷姆"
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
    "defaultValue": "msv",
    "options": [
      {
        "value": "gy",
        "label": {
          "en": "Gray",
          "zh": "戈瑞"
        }
      },
      {
        "value": "mgy",
        "label": {
          "en": "Milligray",
          "zh": "毫戈瑞"
        }
      },
      {
        "value": "rad-d",
        "label": {
          "en": "Rad",
          "zh": "拉德"
        }
      },
      {
        "value": "sv",
        "label": {
          "en": "Sievert",
          "zh": "希沃特"
        }
      },
      {
        "value": "msv",
        "label": {
          "en": "Millisievert",
          "zh": "毫希沃特"
        }
      },
      {
        "value": "rem",
        "label": {
          "en": "Rem",
          "zh": "雷姆"
        }
      }
    ]
  }
];
const config = {
  "units": [
    {
      "id": "gy",
      "label": {
        "en": "Gray",
        "zh": "戈瑞"
      },
      "factor": 1,
      "symbol": "Gy"
    },
    {
      "id": "mgy",
      "label": {
        "en": "Milligray",
        "zh": "毫戈瑞"
      },
      "factor": 0.001,
      "symbol": "mGy"
    },
    {
      "id": "rad-d",
      "label": {
        "en": "Rad",
        "zh": "拉德"
      },
      "factor": 0.01,
      "symbol": "rad"
    },
    {
      "id": "sv",
      "label": {
        "en": "Sievert",
        "zh": "希沃特"
      },
      "factor": 1,
      "symbol": "Sv"
    },
    {
      "id": "msv",
      "label": {
        "en": "Millisievert",
        "zh": "毫希沃特"
      },
      "factor": 0.001,
      "symbol": "mSv"
    },
    {
      "id": "rem",
      "label": {
        "en": "Rem",
        "zh": "雷姆"
      },
      "factor": 0.01,
      "symbol": "rem"
    }
  ]
};
const runner = createUnitRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-radiation-dose-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
