import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "totalHours",
    "kind": "number",
    "label": {
      "en": "Total hours",
      "zh": "总工时"
    },
    "defaultValue": 40,
    "min": 0,
    "max": 10000,
    "step": 0.1
  },
  {
    "id": "billablePercent",
    "kind": "number",
    "label": {
      "en": "Billable percent (%)",
      "zh": "可计费比例（%）"
    },
    "defaultValue": 75,
    "min": 0,
    "max": 100,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Billable hours",
        "zh": "可计费工时"
      },
      "expression": "totalHours*billablePercent/100"
    },
    {
      "label": {
        "en": "Non-billable hours",
        "zh": "非计费工时"
      },
      "expression": "totalHours*(1-billablePercent/100)"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-billable-hours-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
