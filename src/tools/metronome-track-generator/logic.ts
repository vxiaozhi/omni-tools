import { createAudioSpec } from "../_shared/auto/audio";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fieldSpecs: FieldSpec[] = [
  {
    "id": "bpm",
    "kind": "number",
    "label": {
      "en": "Tempo (BPM)",
      "zh": "速度（BPM）"
    },
    "defaultValue": 120,
    "min": 30,
    "max": 300,
    "step": 1
  },
  {
    "id": "beats",
    "kind": "number",
    "label": {
      "en": "Beats",
      "zh": "拍数"
    },
    "defaultValue": 8,
    "min": 1,
    "max": 64,
    "step": 1
  },
  {
    "id": "accentEvery",
    "kind": "number",
    "label": {
      "en": "Accent every N beats",
      "zh": "每 N 拍重音"
    },
    "defaultValue": 4,
    "min": 1,
    "max": 16,
    "step": 1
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
  }
];
export const spec: ToolSpec = createAudioSpec("metronome", fieldSpecs);
export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
