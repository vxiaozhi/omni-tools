import { createImageSpec } from "../_shared/auto/image";
import type { FieldSpec, FieldValue, Locale } from "../_shared/auto/types";

const fieldSpecs: FieldSpec[] = [
  {
    "id": "size",
    "kind": "number",
    "label": {
      "en": "Size (px)",
      "zh": "尺寸（px）"
    },
    "defaultValue": 64,
    "min": 16,
    "max": 512,
    "step": 1
  }
];
export const spec = createImageSpec("favicon", fieldSpecs);
export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
