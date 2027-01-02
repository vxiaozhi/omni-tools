import { createCssRunner } from "../_shared/auto/css";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "color1",
    "kind": "color",
    "label": {
      "en": "Foreground",
      "zh": "前景色"
    },
    "defaultValue": "#0f172a"
  },
  {
    "id": "color2",
    "kind": "color",
    "label": {
      "en": "Background",
      "zh": "背景色"
    },
    "defaultValue": "#ffffff"
  }
];
const runner = createCssRunner("color-contrast");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-wcag-contrast-checker.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
