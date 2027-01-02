import { createDateRunner } from "../_shared/auto/date";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "seconds",
    "kind": "number",
    "label": {
      "en": "Seconds",
      "zh": "秒数"
    },
    "defaultValue": 3661,
    "min": 0,
    "max": 1000000000,
    "step": 1
  }
];
const runner = createDateRunner("duration");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-duration-formatter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
