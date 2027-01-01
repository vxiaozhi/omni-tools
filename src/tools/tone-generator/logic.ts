import { createAudioSpec } from "../_shared/auto/audio";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fieldSpecs: FieldSpec[] = [
  {
    "id": "frequency",
    "kind": "number",
    "label": {
      "en": "Frequency (Hz)",
      "zh": "频率（Hz）"
    },
    "defaultValue": 440,
    "min": 20,
    "max": 18000,
    "step": 1
  },
  {
    "id": "duration",
    "kind": "number",
    "label": {
      "en": "Duration (seconds)",
      "zh": "时长（秒）"
    },
    "defaultValue": 1.5,
    "min": 0.1,
    "max": 8,
    "step": 0.1
  },
  {
    "id": "volume",
    "kind": "number",
    "label": {
      "en": "Volume",
      "zh": "音量"
    },
    "defaultValue": 0.35,
    "min": 0.01,
    "max": 1,
    "step": 0.01
  },
  {
    "id": "wave",
    "kind": "select",
    "label": {
      "en": "Waveform",
      "zh": "波形"
    },
    "defaultValue": "sine",
    "options": [
      {
        "value": "sine",
        "label": {
          "en": "Sine",
          "zh": "正弦"
        }
      },
      {
        "value": "square",
        "label": {
          "en": "Square",
          "zh": "方波"
        }
      },
      {
        "value": "triangle",
        "label": {
          "en": "Triangle",
          "zh": "三角波"
        }
      },
      {
        "value": "saw",
        "label": {
          "en": "Saw",
          "zh": "锯齿波"
        }
      }
    ]
  }
];
export const spec: ToolSpec = createAudioSpec("tone", fieldSpecs);
export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
