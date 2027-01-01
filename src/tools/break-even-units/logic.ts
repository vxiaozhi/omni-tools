import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "fixedCost",
    "kind": "number",
    "label": {
      "en": "Fixed cost",
      "zh": "固定成本"
    },
    "defaultValue": 20000,
    "min": 0,
    "max": 1000000000000,
    "step": 0.01
  },
  {
    "id": "price",
    "kind": "number",
    "label": {
      "en": "Price per unit",
      "zh": "单价"
    },
    "defaultValue": 25,
    "min": 0.01,
    "max": 1000000000000,
    "step": 0.01
  },
  {
    "id": "variableCost",
    "kind": "number",
    "label": {
      "en": "Variable cost per unit",
      "zh": "单位变动成本"
    },
    "defaultValue": 10,
    "min": 0,
    "max": 1000000000000,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Break-even units",
        "zh": "盈亏平衡销量"
      },
      "expression": "fixedCost/(price-variableCost)"
    },
    {
      "label": {
        "en": "Contribution margin",
        "zh": "单位贡献毛益"
      },
      "expression": "price-variableCost"
    }
  ],
  "validations": [
    {
      "expression": "price > variableCost",
      "error": {
        "en": "Price must exceed variable cost",
        "zh": "单价必须高于单位变动成本"
      }
    }
  ]
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-break-even-units.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
