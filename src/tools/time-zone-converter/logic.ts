import { createDateRunner } from "../_shared/auto/date";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "datetime",
    "kind": "text",
    "label": {
      "en": "Local date and time",
      "zh": "本地日期和时间"
    },
    "defaultValue": "2027-01-01 09:00"
  },
  {
    "id": "fromZone",
    "kind": "text",
    "label": {
      "en": "From time zone",
      "zh": "源时区"
    },
    "defaultValue": "Asia/Shanghai"
  },
  {
    "id": "toZone",
    "kind": "text",
    "label": {
      "en": "To time zone",
      "zh": "目标时区"
    },
    "defaultValue": "America/Los_Angeles"
  }
];
const runner = createDateRunner("timezone");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-time-zone-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
