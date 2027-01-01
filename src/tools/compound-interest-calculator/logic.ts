import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "principal",
    "kind": "number",
    "label": {
      "en": "Principal",
      "zh": "本金"
    },
    "defaultValue": 10000,
    "min": 0,
    "max": 1000000000000,
    "step": 0.01
  },
  {
    "id": "rate",
    "kind": "number",
    "label": {
      "en": "Annual rate (%)",
      "zh": "年利率（%）"
    },
    "defaultValue": 7,
    "min": -100,
    "max": 1000,
    "step": 0.01
  },
  {
    "id": "years",
    "kind": "number",
    "label": {
      "en": "Years",
      "zh": "年数"
    },
    "defaultValue": 10,
    "min": 0,
    "max": 200,
    "step": 0.1
  },
  {
    "id": "compounds",
    "kind": "number",
    "label": {
      "en": "Compounds per year",
      "zh": "每年复利次数"
    },
    "defaultValue": 12,
    "min": 1,
    "max": 365,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Future value",
        "zh": "未来价值"
      },
      "expression": "principal*(1+rate/100/compounds)^(compounds*years)"
    },
    {
      "label": {
        "en": "Interest earned",
        "zh": "利息收益"
      },
      "expression": "principal*(1+rate/100/compounds)^(compounds*years)-principal"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-compound-interest-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
