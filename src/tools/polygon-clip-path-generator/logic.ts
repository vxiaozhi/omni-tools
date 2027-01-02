import { createCssRunner } from "../_shared/auto/css";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "points",
    "kind": "textarea",
    "label": {
      "en": "Polygon points",
      "zh": "多边形顶点"
    },
    "defaultValue": "50% 0, 100% 100%, 0 100%"
  }
];
const runner = createCssRunner("clip-path-polygon");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-polygon-clip-path-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
