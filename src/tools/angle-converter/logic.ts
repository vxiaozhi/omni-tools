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
    "defaultValue": "deg",
    "options": [
      {
        "value": "deg",
        "label": {
          "en": "Degree",
          "zh": "度"
        }
      },
      {
        "value": "rad",
        "label": {
          "en": "Radian",
          "zh": "弧度"
        }
      },
      {
        "value": "grad",
        "label": {
          "en": "Gradian",
          "zh": "百分度"
        }
      },
      {
        "value": "turn",
        "label": {
          "en": "Turn",
          "zh": "圈"
        }
      },
      {
        "value": "arcmin",
        "label": {
          "en": "Arcminute",
          "zh": "角分"
        }
      },
      {
        "value": "arcsec",
        "label": {
          "en": "Arcsecond",
          "zh": "角秒"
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
    "defaultValue": "rad",
    "options": [
      {
        "value": "deg",
        "label": {
          "en": "Degree",
          "zh": "度"
        }
      },
      {
        "value": "rad",
        "label": {
          "en": "Radian",
          "zh": "弧度"
        }
      },
      {
        "value": "grad",
        "label": {
          "en": "Gradian",
          "zh": "百分度"
        }
      },
      {
        "value": "turn",
        "label": {
          "en": "Turn",
          "zh": "圈"
        }
      },
      {
        "value": "arcmin",
        "label": {
          "en": "Arcminute",
          "zh": "角分"
        }
      },
      {
        "value": "arcsec",
        "label": {
          "en": "Arcsecond",
          "zh": "角秒"
        }
      }
    ]
  }
];
const config = {
  "units": [
    {
      "id": "deg",
      "label": {
        "en": "Degree",
        "zh": "度"
      },
      "factor": 0.017453292519943295,
      "symbol": "°"
    },
    {
      "id": "rad",
      "label": {
        "en": "Radian",
        "zh": "弧度"
      },
      "factor": 1,
      "symbol": "rad"
    },
    {
      "id": "grad",
      "label": {
        "en": "Gradian",
        "zh": "百分度"
      },
      "factor": 0.015707963267948967,
      "symbol": "grad"
    },
    {
      "id": "turn",
      "label": {
        "en": "Turn",
        "zh": "圈"
      },
      "factor": 6.283185307179586,
      "symbol": "turn"
    },
    {
      "id": "arcmin",
      "label": {
        "en": "Arcminute",
        "zh": "角分"
      },
      "factor": 0.0002908882086657216,
      "symbol": "′"
    },
    {
      "id": "arcsec",
      "label": {
        "en": "Arcsecond",
        "zh": "角秒"
      },
      "factor": 0.00000484813681109536,
      "symbol": "″"
    }
  ]
};
const runner = createUnitRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-angle-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
