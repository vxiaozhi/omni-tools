import { createImageSpec } from "../_shared/auto/image";
import type { FieldSpec, FieldValue, Locale } from "../_shared/auto/types";

const fieldSpecs: FieldSpec[] = [
  {
    "id": "color",
    "kind": "color",
    "label": {
      "en": "Background color",
      "zh": "背景颜色"
    },
    "defaultValue": "#ffffff"
  }
];
export const spec = createImageSpec("background-fill", fieldSpecs);
export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
