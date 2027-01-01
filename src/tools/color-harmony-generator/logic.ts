import { createCssRunner } from "../_shared/auto/css";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "color1",
    "kind": "color",
    "label": {
      "en": "Base color",
      "zh": "基础颜色"
    },
    "defaultValue": "#2563eb"
  },
  {
    "id": "mode",
    "kind": "select",
    "label": {
      "en": "Harmony",
      "zh": "配色模式"
    },
    "defaultValue": "complementary",
    "options": [
      {
        "value": "complementary",
        "label": {
          "en": "Complementary",
          "zh": "互补色"
        }
      },
      {
        "value": "analogous",
        "label": {
          "en": "Analogous",
          "zh": "类似色"
        }
      },
      {
        "value": "triadic",
        "label": {
          "en": "Triadic",
          "zh": "三角色"
        }
      },
      {
        "value": "tetradic",
        "label": {
          "en": "Tetradic",
          "zh": "四角色"
        }
      }
    ]
  }
];
const runner = createCssRunner("color-harmony");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-color-harmony-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
