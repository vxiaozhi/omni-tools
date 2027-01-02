import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "rate",
    "kind": "number",
    "label": {
      "en": "Annual return (%)",
      "zh": "年化收益率（%）"
    },
    "defaultValue": 8,
    "min": 0.01,
    "max": 1000,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Approximate doubling years",
        "zh": "预计翻倍年数"
      },
      "expression": "72/rate"
    },
    {
      "label": {
        "en": "Exact doubling years",
        "zh": "精确翻倍年数"
      },
      "expression": "ln(2)/ln(1+rate/100)"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-rule-of-72-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
