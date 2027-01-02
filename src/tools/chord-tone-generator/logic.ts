import { createAudioSpec } from "../_shared/auto/audio";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fieldSpecs: FieldSpec[] = [
  {
    "id": "root",
    "kind": "number",
    "label": {
      "en": "Root frequency (Hz)",
      "zh": "根音频率（Hz）"
    },
    "defaultValue": 261.63,
    "min": 50,
    "max": 1500,
    "step": 0.01
  },
  {
    "id": "type",
    "kind": "select",
    "label": {
      "en": "Chord type",
      "zh": "和弦类型"
    },
    "defaultValue": "major",
    "options": [
      {
        "value": "major",
        "label": {
          "en": "Major",
          "zh": "大三和弦"
        }
      },
      {
        "value": "minor",
        "label": {
          "en": "Minor",
          "zh": "小三和弦"
        }
      },
      {
        "value": "dominant7",
        "label": {
          "en": "Dominant 7th",
          "zh": "属七和弦"
        }
      }
    ]
  },
  {
    "id": "duration",
    "kind": "number",
    "label": {
      "en": "Duration (seconds)",
      "zh": "时长（秒）"
    },
    "defaultValue": 2,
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
    "defaultValue": 0.25,
    "min": 0.01,
    "max": 1,
    "step": 0.01
  }
];
export const spec: ToolSpec = createAudioSpec("chord", fieldSpecs);
export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
