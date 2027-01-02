import { createImageSpec } from "../_shared/auto/image";
import type { FieldSpec, FieldValue, Locale } from "../_shared/auto/types";

const fieldSpecs: FieldSpec[] = [
  {
    "id": "percent",
    "kind": "number",
    "label": {
      "en": "Scale (%)",
      "zh": "缩放比例（%）"
    },
    "defaultValue": 50,
    "min": 1,
    "max": 500,
    "step": 1
  }
];
export const spec = createImageSpec("resize-percent", fieldSpecs);
export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
