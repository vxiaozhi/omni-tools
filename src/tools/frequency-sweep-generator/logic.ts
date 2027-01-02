import { createAudioSpec } from "../_shared/auto/audio";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fieldSpecs: FieldSpec[] = [
  {
    "id": "startFrequency",
    "kind": "number",
    "label": {
      "en": "Start frequency (Hz)",
      "zh": "起始频率（Hz）"
    },
    "defaultValue": 220,
    "min": 20,
    "max": 18000,
    "step": 1
  },
  {
    "id": "endFrequency",
    "kind": "number",
    "label": {
      "en": "End frequency (Hz)",
      "zh": "结束频率（Hz）"
    },
    "defaultValue": 1760,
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
    "defaultValue": 3,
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
    "defaultValue": 0.3,
    "min": 0.01,
    "max": 1,
    "step": 0.01
  }
];
export const spec: ToolSpec = createAudioSpec("sweep", fieldSpecs);
export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
