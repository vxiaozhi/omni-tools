import { describe, expect, it } from "vitest";
import { generateLoremIpsum, randomInt } from "./logic";

describe("lorem ipsum generator", () => {
  it("generates stable paragraphs and supports html", () => {
    const text = generateLoremIpsum({
      paragraphCount: 2,
      sentencePerParagraph: 2,
      wordCount: 3,
      random: () => 0
    });
    expect(text).toContain("Lorem ipsum dolor sit amet, consectetur adipiscing elit.");
    expect(text.split("\n\n")).toHaveLength(2);
    expect(generateLoremIpsum({ asHtml: true, paragraphCount: 2, random: () => 0 })).toContain("<p>");
  });

  it("samples inclusive integer ranges", () => {
    expect(randomInt(3, 8, () => 0)).toBe(3);
    expect(randomInt(3, 8, () => 0.9999)).toBe(8);
  });
});
