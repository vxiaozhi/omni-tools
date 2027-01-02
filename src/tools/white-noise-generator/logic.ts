import { createAudioSpec } from "../_shared/auto/audio";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fieldSpecs: FieldSpec[] = [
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
    "defaultValue": 0.25,
    "min": 0.01,
    "max": 1,
    "step": 0.01
  }
];
export const spec: ToolSpec = createAudioSpec("noise", fieldSpecs);
export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
