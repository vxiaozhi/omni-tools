import { createImageSpec } from "../_shared/auto/image";
import type { FieldSpec, FieldValue, Locale } from "../_shared/auto/types";

const fieldSpecs: FieldSpec[] = [
  {
    "id": "width",
    "kind": "number",
    "label": {
      "en": "ASCII width",
      "zh": "ASCII 宽度"
    },
    "defaultValue": 100,
    "min": 20,
    "max": 240,
    "step": 1
  },
  {
    "id": "ramp",
    "kind": "text",
    "label": {
      "en": "Brightness ramp",
      "zh": "亮度字符"
    },
    "defaultValue": "@%#*+=-:. "
  }
];
export const spec = createImageSpec("ascii-art", fieldSpecs);
export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
