import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "customers",
    "kind": "number",
    "label": {
      "en": "Active customers",
      "zh": "活跃客户数"
    },
    "defaultValue": 250,
    "min": 0,
    "max": 1000000000,
    "step": 1
  },
  {
    "id": "arpu",
    "kind": "number",
    "label": {
      "en": "Average monthly revenue",
      "zh": "平均月收入"
    },
    "defaultValue": 99,
    "min": 0,
    "max": 1000000000,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "MRR",
        "zh": "月度经常性收入"
      },
      "expression": "customers*arpu"
    },
    {
      "label": {
        "en": "ARR",
        "zh": "年度经常性收入"
      },
      "expression": "customers*arpu*12"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-arr-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
