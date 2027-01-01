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
    "defaultValue": "px",
    "options": [
      {
        "value": "px",
        "label": {
          "en": "Pixel (96dpi)",
          "zh": "像素（96dpi）"
        }
      },
      {
        "value": "pt",
        "label": {
          "en": "Point",
          "zh": "点"
        }
      },
      {
        "value": "pc",
        "label": {
          "en": "Pica",
          "zh": "派卡"
        }
      },
      {
        "value": "in-t",
        "label": {
          "en": "Inch",
          "zh": "英寸"
        }
      },
      {
        "value": "cm-t",
        "label": {
          "en": "Centimeter",
          "zh": "厘米"
        }
      },
      {
        "value": "mm-t",
        "label": {
          "en": "Millimeter",
          "zh": "毫米"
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
    "defaultValue": "pt",
    "options": [
      {
        "value": "px",
        "label": {
          "en": "Pixel (96dpi)",
          "zh": "像素（96dpi）"
        }
      },
      {
        "value": "pt",
        "label": {
          "en": "Point",
          "zh": "点"
        }
      },
      {
        "value": "pc",
        "label": {
          "en": "Pica",
          "zh": "派卡"
        }
      },
      {
        "value": "in-t",
        "label": {
          "en": "Inch",
          "zh": "英寸"
        }
      },
      {
        "value": "cm-t",
        "label": {
          "en": "Centimeter",
          "zh": "厘米"
        }
      },
      {
        "value": "mm-t",
        "label": {
          "en": "Millimeter",
          "zh": "毫米"
        }
      }
    ]
  }
];
const config = {
  "units": [
    {
      "id": "px",
      "label": {
        "en": "Pixel (96dpi)",
        "zh": "像素（96dpi）"
      },
      "factor": 1,
      "symbol": "px"
    },
    {
      "id": "pt",
      "label": {
        "en": "Point",
        "zh": "点"
      },
      "factor": 1.333333333,
      "symbol": "pt"
    },
    {
      "id": "pc",
      "label": {
        "en": "Pica",
        "zh": "派卡"
      },
      "factor": 16,
      "symbol": "pc"
    },
    {
      "id": "in-t",
      "label": {
        "en": "Inch",
        "zh": "英寸"
      },
      "factor": 96,
      "symbol": "in"
    },
    {
      "id": "cm-t",
      "label": {
        "en": "Centimeter",
        "zh": "厘米"
      },
      "factor": 37.79527559,
      "symbol": "cm"
    },
    {
      "id": "mm-t",
      "label": {
        "en": "Millimeter",
        "zh": "毫米"
      },
      "factor": 3.779527559,
      "symbol": "mm"
    }
  ]
};
const runner = createUnitRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-typography-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
