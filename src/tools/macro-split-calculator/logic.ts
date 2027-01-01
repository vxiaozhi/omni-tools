import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "calories",
    "kind": "number",
    "label": {
      "en": "Daily calories",
      "zh": "每日热量"
    },
    "defaultValue": 2200,
    "min": 0,
    "max": 100000,
    "step": 1
  },
  {
    "id": "proteinPercent",
    "kind": "number",
    "label": {
      "en": "Protein (%)",
      "zh": "蛋白质（%）"
    },
    "defaultValue": 25,
    "min": 0,
    "max": 100,
    "step": 0.1
  },
  {
    "id": "carbPercent",
    "kind": "number",
    "label": {
      "en": "Carbohydrate (%)",
      "zh": "碳水（%）"
    },
    "defaultValue": 45,
    "min": 0,
    "max": 100,
    "step": 0.1
  },
  {
    "id": "fatPercent",
    "kind": "number",
    "label": {
      "en": "Fat (%)",
      "zh": "脂肪（%）"
    },
    "defaultValue": 30,
    "min": 0,
    "max": 100,
    "step": 0.1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Protein grams",
        "zh": "蛋白质克数"
      },
      "expression": "calories*proteinPercent/100/4",
      "suffix": "g"
    },
    {
      "label": {
        "en": "Carbohydrate grams",
        "zh": "碳水克数"
      },
      "expression": "calories*carbPercent/100/4",
      "suffix": "g"
    },
    {
      "label": {
        "en": "Fat grams",
        "zh": "脂肪克数"
      },
      "expression": "calories*fatPercent/100/9",
      "suffix": "g"
    }
  ],
  "validations": [
    {
      "expression": "proteinPercent+carbPercent+fatPercent == 100",
      "error": {
        "en": "Macro percentages must add up to 100%",
        "zh": "宏量营养素比例之和必须为 100%"
      }
    }
  ]
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-macro-split-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
