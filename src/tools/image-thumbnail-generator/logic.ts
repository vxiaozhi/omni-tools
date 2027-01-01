import { createImageSpec } from "../_shared/auto/image";
import type { FieldSpec, FieldValue, Locale } from "../_shared/auto/types";

const fieldSpecs: FieldSpec[] = [
  {
    "id": "max",
    "kind": "number",
    "label": {
      "en": "Maximum edge (px)",
      "zh": "最长边（px）"
    },
    "defaultValue": 256,
    "min": 16,
    "max": 4096,
    "step": 1
  }
];
export const spec = createImageSpec("thumbnail", fieldSpecs);
export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
