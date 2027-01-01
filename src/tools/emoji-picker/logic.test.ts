import { describe, expect, it } from "vitest";
import { EMOJIS, groupEmojis, searchEmojis } from "./logic";

describe("emoji picker", () => {
  it("loads emoji metadata with keywords", () => {
    expect(EMOJIS.length).toBeGreaterThan(1000);
    expect(EMOJIS.every((emoji) => emoji.emoji && emoji.name && emoji.group)).toBe(true);
    expect(groupEmojis(EMOJIS).length).toBeGreaterThan(5);
  });

  it("searches by name", () => {
    const results = searchEmojis("grinning face");
    expect(results.some((emoji) => emoji.name === "grinning face")).toBe(true);
  });
});
