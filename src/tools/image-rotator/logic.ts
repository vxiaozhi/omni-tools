import { createImageSpec } from "../_shared/auto/image";
import type { FieldSpec, FieldValue, Locale } from "../_shared/auto/types";

const fieldSpecs: FieldSpec[] = [
  {
    "id": "angle",
    "kind": "select",
    "label": {
      "en": "Rotation",
      "zh": "旋转角度"
    },
    "defaultValue": "90",
    "options": [
      {
        "value": "90",
        "label": {
          "en": "90° clockwise",
          "zh": "顺时针 90°"
        }
      },
      {
        "value": "180",
        "label": {
          "en": "180°",
          "zh": "180°"
        }
      },
      {
        "value": "270",
        "label": {
          "en": "270° clockwise",
          "zh": "顺时针 270°"
        }
      }
    ]
  }
];
export const spec = createImageSpec("rotate", fieldSpecs);
export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
