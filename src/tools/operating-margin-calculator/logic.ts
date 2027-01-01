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
    "id": "operatingIncome",
    "kind": "number",
    "label": {
      "en": "Operating income",
      "zh": "营业利润"
    },
    "defaultValue": 18000,
    "min": -1000000000000,
    "max": 1000000000000,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Operating margin",
        "zh": "营业利润率"
      },
      "expression": "operatingIncome/revenue*100",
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
    filename: "omnitools-operating-margin-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
