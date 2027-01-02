import { createGeneratorRunner } from "../_shared/auto/generator";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [];
const runner = createGeneratorRunner("random-ip");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-random-ipv4-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
  regenerate: true,
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
