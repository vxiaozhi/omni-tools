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
    "id": "contributionRatio",
    "kind": "number",
    "label": {
      "en": "Contribution margin (%)",
      "zh": "贡献毛益率（%）"
    },
    "defaultValue": 40,
    "min": 0.01,
    "max": 100,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Break-even revenue",
        "zh": "盈亏平衡收入"
      },
      "expression": "fixedCost/(contributionRatio/100)"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-break-even-revenue.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
