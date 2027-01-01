import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = {
  "input": "Create an image prompt for a {{style}} illustration.\n\nSubject: {{subject}}\nSetting: {{setting}}\nComposition: {{composition}}\nLighting: {{lighting}}\nPalette: {{palette}}\nConstraints: {{constraints}}\n\nReturn a concise positive prompt and a negative prompt.",
  "style": "clean editorial vector",
  "subject": "a collection of browser tool icons",
  "setting": "minimal workspace",
  "composition": "balanced wide banner",
  "lighting": "soft daylight",
  "palette": "blue, violet, warm white",
  "constraints": "no text, no logos"
};
const edgeValues = {
  "input": "",
  "style": "clean editorial vector",
  "subject": "a collection of browser tool icons",
  "setting": "minimal workspace",
  "composition": "balanced wide banner",
  "lighting": "soft daylight",
  "palette": "blue, violet, warm white",
  "constraints": "no text, no logos"
};

function hasOutput(result: ReturnType<typeof spec.run>) {
  return result.ok && (
    result.text !== undefined ||
    Boolean(result.rows?.length) ||
    Boolean(result.table) ||
    Boolean(result.image) ||
    Boolean(result.notice)
  );
}

describe("image-prompt-generator", () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(true);
  });
});
