import { createDateRunner } from "../_shared/auto/date";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "target",
    "kind": "text",
    "label": {
      "en": "Target date and time",
      "zh": "目标日期和时间"
    },
    "defaultValue": "2027-12-31T23:59:59Z"
  }
];
const runner = createDateRunner("countdown");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-countdown-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
