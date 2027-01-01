import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "wallArea",
    "kind": "number",
    "label": {
      "en": "Wall area (m²)",
      "zh": "墙面面积（m²）"
    },
    "defaultValue": 40,
    "min": 0,
    "max": 10000000,
    "step": 0.1
  },
  {
    "id": "rollWidth",
    "kind": "number",
    "label": {
      "en": "Roll width (m)",
      "zh": "卷宽（m）"
    },
    "defaultValue": 0.53,
    "min": 0.01,
    "max": 10,
    "step": 0.01
  },
  {
    "id": "rollLength",
    "kind": "number",
    "label": {
      "en": "Roll length (m)",
      "zh": "卷长（m）"
    },
    "defaultValue": 10,
    "min": 0.1,
    "max": 100,
    "step": 0.1
  },
  {
    "id": "waste",
    "kind": "number",
    "label": {
      "en": "Waste (%)",
      "zh": "损耗（%）"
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
        "en": "Usable area per roll",
        "zh": "每卷可用面积"
      },
      "expression": "rollWidth*rollLength*(1-waste/100)"
    },
    {
      "label": {
        "en": "Rolls needed",
        "zh": "所需卷数"
      },
      "expression": "wallArea/(rollWidth*rollLength*(1-waste/100))"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-wallpaper-rolls-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
