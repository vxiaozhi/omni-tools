import { createCssRunner } from "../_shared/auto/css";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "color1",
    "kind": "color",
    "label": {
      "en": "Original color",
      "zh": "原始颜色"
    },
    "defaultValue": "#e11d48"
  },
  {
    "id": "mode",
    "kind": "select",
    "label": {
      "en": "Simulation",
      "zh": "模拟类型"
    },
    "defaultValue": "deuteranopia",
    "options": [
      {
        "value": "protanopia",
        "label": {
          "en": "Protanopia",
          "zh": "红色盲"
        }
      },
      {
        "value": "deuteranopia",
        "label": {
          "en": "Deuteranopia",
          "zh": "绿色盲"
        }
      },
      {
        "value": "tritanopia",
        "label": {
          "en": "Tritanopia",
          "zh": "蓝色盲"
        }
      },
      {
        "value": "achromatopsia",
        "label": {
          "en": "Achromatopsia",
          "zh": "全色盲"
        }
      }
    ]
  }
];
const runner = createCssRunner("color-blindness");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-color-blindness-simulator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
