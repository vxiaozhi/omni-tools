import { createImageSpec } from "../_shared/auto/image";
import type { FieldSpec, FieldValue, Locale } from "../_shared/auto/types";

const fieldSpecs: FieldSpec[] = [
  {
    "id": "format",
    "kind": "select",
    "label": {
      "en": "Output format",
      "zh": "输出格式"
    },
    "defaultValue": "image/webp",
    "options": [
      {
        "value": "image/png",
        "label": {
          "en": "PNG",
          "zh": "PNG"
        }
      },
      {
        "value": "image/jpeg",
        "label": {
          "en": "JPEG",
          "zh": "JPEG"
        }
      },
      {
        "value": "image/webp",
        "label": {
          "en": "WebP",
          "zh": "WebP"
        }
      }
    ]
  }
];
export const spec = createImageSpec("format-convert", fieldSpecs);
export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
