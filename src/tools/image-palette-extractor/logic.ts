import { createImageSpec } from "../_shared/auto/image";
import type { FieldSpec, FieldValue, Locale } from "../_shared/auto/types";

const fieldSpecs: FieldSpec[] = [
  {
    "id": "count",
    "kind": "number",
    "label": {
      "en": "Colors",
      "zh": "颜色数量"
    },
    "defaultValue": 6,
    "min": 3,
    "max": 16,
    "step": 1
  }
];
export const spec = createImageSpec("palette-extract", fieldSpecs);
export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
