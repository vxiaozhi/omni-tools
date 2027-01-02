import { createGeneratorRunner } from "../_shared/auto/generator";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "start",
    "kind": "text",
    "label": {
      "en": "Start date",
      "zh": "开始日期"
    },
    "defaultValue": "1970-01-01"
  },
  {
    "id": "end",
    "kind": "text",
    "label": {
      "en": "End date",
      "zh": "结束日期"
    },
    "defaultValue": "2010-12-31"
  }
];
const runner = createGeneratorRunner("random-date");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-random-birthday-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
  regenerate: true,
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
