import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "area",
    "kind": "number",
    "label": {
      "en": "Area (m²)",
      "zh": "面积（m²）"
    },
    "defaultValue": 12,
    "min": 0,
    "max": 10000000,
    "step": 0.01
  },
  {
    "id": "tileWidth",
    "kind": "number",
    "label": {
      "en": "Tile width (cm)",
      "zh": "瓷砖宽（cm）"
    },
    "defaultValue": 60,
    "min": 0.1,
    "max": 500,
    "step": 0.1
  },
  {
    "id": "tileHeight",
    "kind": "number",
    "label": {
      "en": "Tile height (cm)",
      "zh": "瓷砖高（cm）"
    },
    "defaultValue": 60,
    "min": 0.1,
    "max": 500,
    "step": 0.1
  },
  {
    "id": "waste",
    "kind": "number",
    "label": {
      "en": "Waste allowance (%)",
      "zh": "损耗率（%）"
    },
    "defaultValue": 10,
    "min": 0,
    "max": 100,
    "step": 0.1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Tiles without waste",
        "zh": "不计损耗瓷片数"
      },
      "expression": "area/((tileWidth/100)*(tileHeight/100))"
    },
    {
      "label": {
        "en": "Tiles to buy",
        "zh": "建议购买数量"
      },
      "expression": "area/((tileWidth/100)*(tileHeight/100))*(1+waste/100)"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-tile-count-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
