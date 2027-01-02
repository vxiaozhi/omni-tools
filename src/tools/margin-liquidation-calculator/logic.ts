import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "entry",
    "kind": "number",
    "label": {
      "en": "Entry price",
      "zh": "开仓价格"
    },
    "defaultValue": 100,
    "min": 0,
    "max": 1000000000000,
    "step": 0.01
  },
  {
    "id": "leverage",
    "kind": "number",
    "label": {
      "en": "Leverage",
      "zh": "杠杆倍数"
    },
    "defaultValue": 5,
    "min": 1,
    "max": 1000,
    "step": 1
  },
  {
    "id": "maintenance",
    "kind": "number",
    "label": {
      "en": "Maintenance margin (%)",
      "zh": "维持保证金率（%）"
    },
    "defaultValue": 0.5,
    "min": 0,
    "max": 100,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Liquidation price",
        "zh": "预计强平价格"
      },
      "expression": "entry*(1-1/leverage+maintenance/100)"
    },
    {
      "label": {
        "en": "Distance to liquidation",
        "zh": "距离强平比例"
      },
      "expression": "1/leverage*100-maintenance",
      "suffix": "%"
    }
  ],
  "validations": [
    {
      "expression": "maintenance/100 < 1/leverage",
      "error": {
        "en": "Maintenance margin must be below the initial margin requirement",
        "zh": "维持保证金率必须低于初始保证金要求"
      }
    }
  ]
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-margin-liquidation-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
