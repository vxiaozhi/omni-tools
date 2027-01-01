import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "gain",
    "kind": "number",
    "label": {
      "en": "Net gain",
      "zh": "净收益"
    },
    "defaultValue": 15000,
    "min": -1000000000000,
    "max": 1000000000000,
    "step": 0.01
  },
  {
    "id": "investment",
    "kind": "number",
    "label": {
      "en": "Investment",
      "zh": "投资额"
    },
    "defaultValue": 50000,
    "min": 0.01,
    "max": 1000000000000,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "ROI",
        "zh": "投资回报率"
      },
      "expression": "gain/investment*100",
      "suffix": "%"
    },
    {
      "label": {
        "en": "Return multiplier",
        "zh": "回报倍数"
      },
      "expression": "1+gain/investment"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-roi-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
