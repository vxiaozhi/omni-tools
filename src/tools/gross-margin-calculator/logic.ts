import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "revenue",
    "kind": "number",
    "label": {
      "en": "Revenue",
      "zh": "收入"
    },
    "defaultValue": 120000,
    "min": 0,
    "max": 1000000000000,
    "step": 0.01
  },
  {
    "id": "cogs",
    "kind": "number",
    "label": {
      "en": "Cost of goods sold",
      "zh": "销售成本"
    },
    "defaultValue": 68000,
    "min": 0,
    "max": 1000000000000,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Gross profit",
        "zh": "毛利润"
      },
      "expression": "revenue-cogs"
    },
    {
      "label": {
        "en": "Gross margin",
        "zh": "毛利率"
      },
      "expression": "(revenue-cogs)/revenue*100",
      "suffix": "%"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-gross-margin-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
