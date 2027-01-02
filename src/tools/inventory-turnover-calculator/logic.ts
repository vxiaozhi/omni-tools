import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "cogs",
    "kind": "number",
    "label": {
      "en": "Annual cost of goods sold",
      "zh": "年度销售成本"
    },
    "defaultValue": 480000,
    "min": 0,
    "max": 1000000000000,
    "step": 0.01
  },
  {
    "id": "averageInventory",
    "kind": "number",
    "label": {
      "en": "Average inventory",
      "zh": "平均库存"
    },
    "defaultValue": 60000,
    "min": 0.01,
    "max": 1000000000000,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Inventory turnover",
        "zh": "库存周转率"
      },
      "expression": "cogs/averageInventory"
    },
    {
      "label": {
        "en": "Days inventory outstanding",
        "zh": "库存周转天数"
      },
      "expression": "365/(cogs/averageInventory)"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-inventory-turnover-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
