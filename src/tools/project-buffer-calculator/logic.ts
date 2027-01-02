import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "estimate",
    "kind": "number",
    "label": {
      "en": "Base estimate (days)",
      "zh": "基础估算（天）"
    },
    "defaultValue": 20,
    "min": 0,
    "max": 1000000000,
    "step": 0.1
  },
  {
    "id": "riskPercent",
    "kind": "number",
    "label": {
      "en": "Risk buffer (%)",
      "zh": "风险缓冲（%）"
    },
    "defaultValue": 20,
    "min": 0,
    "max": 500,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Buffer",
        "zh": "缓冲"
      },
      "expression": "estimate*riskPercent/100"
    },
    {
      "label": {
        "en": "Committed estimate",
        "zh": "承诺估算"
      },
      "expression": "estimate*(1+riskPercent/100)"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-project-buffer-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
