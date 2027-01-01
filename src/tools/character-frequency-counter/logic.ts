import { createTextRunner } from "../_shared/auto/text";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "input",
    "kind": "textarea",
    "label": {
      "en": "Text",
      "zh": "文本"
    },
    "defaultValue": "abracadabra"
  }
];
const config = {
  "operation": "char-frequency"
};
const runner = createTextRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-character-frequency-counter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
