import { createImageSpec } from "../_shared/auto/image";
import type { FieldSpec, FieldValue, Locale } from "../_shared/auto/types";

const fieldSpecs: FieldSpec[] = [
  {
    "id": "size",
    "kind": "number",
    "label": {
      "en": "Pixel size",
      "zh": "像素尺寸"
    },
    "defaultValue": 12,
    "min": 2,
    "max": 200,
    "step": 1
  }
];
export const spec = createImageSpec("pixelate", fieldSpecs);
export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
