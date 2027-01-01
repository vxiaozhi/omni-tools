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
    "defaultValue": "kpa",
    "options": [
      {
        "value": "pa",
        "label": {
          "en": "Pascal",
          "zh": "帕斯卡"
        }
      },
      {
        "value": "kpa",
        "label": {
          "en": "Kilopascal",
          "zh": "千帕"
        }
      },
      {
        "value": "bar",
        "label": {
          "en": "Bar",
          "zh": "巴"
        }
      },
      {
        "value": "psi",
        "label": {
          "en": "Pound/square inch",
          "zh": "磅/平方英寸"
        }
      },
      {
        "value": "atm",
        "label": {
          "en": "Atmosphere",
          "zh": "标准大气压"
        }
      },
      {
        "value": "mmhg",
        "label": {
          "en": "Millimeter Hg",
          "zh": "毫米汞柱"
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
    "defaultValue": "psi",
    "options": [
      {
        "value": "pa",
        "label": {
          "en": "Pascal",
          "zh": "帕斯卡"
        }
      },
      {
        "value": "kpa",
        "label": {
          "en": "Kilopascal",
          "zh": "千帕"
        }
      },
      {
        "value": "bar",
        "label": {
          "en": "Bar",
          "zh": "巴"
        }
      },
      {
        "value": "psi",
        "label": {
          "en": "Pound/square inch",
          "zh": "磅/平方英寸"
        }
      },
      {
        "value": "atm",
        "label": {
          "en": "Atmosphere",
          "zh": "标准大气压"
        }
      },
      {
        "value": "mmhg",
        "label": {
          "en": "Millimeter Hg",
          "zh": "毫米汞柱"
        }
      }
    ]
  }
];
const config = {
  "units": [
    {
      "id": "pa",
      "label": {
        "en": "Pascal",
        "zh": "帕斯卡"
      },
      "factor": 1,
      "symbol": "Pa"
    },
    {
      "id": "kpa",
      "label": {
        "en": "Kilopascal",
        "zh": "千帕"
      },
      "factor": 1000,
      "symbol": "kPa"
    },
    {
      "id": "bar",
      "label": {
        "en": "Bar",
        "zh": "巴"
      },
      "factor": 100000,
      "symbol": "bar"
    },
    {
      "id": "psi",
      "label": {
        "en": "Pound/square inch",
        "zh": "磅/平方英寸"
      },
      "factor": 6894.757293,
      "symbol": "psi"
    },
    {
      "id": "atm",
      "label": {
        "en": "Atmosphere",
        "zh": "标准大气压"
      },
      "factor": 101325,
      "symbol": "atm"
    },
    {
      "id": "mmhg",
      "label": {
        "en": "Millimeter Hg",
        "zh": "毫米汞柱"
      },
      "factor": 133.322368,
      "symbol": "mmHg"
    }
  ]
};
const runner = createUnitRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-pressure-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
