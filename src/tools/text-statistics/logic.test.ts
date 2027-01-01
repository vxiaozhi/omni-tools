import { describe, expect, it } from "vitest";
import { formatBytes, getStringSizeInBytes, getTextStatistics } from "./logic";

describe("text statistics", () => {
  it("counts characters, words, lines and bytes", () => {
    expect(getTextStatistics("Hello 世界\nsecond line")).toEqual({
      characters: 20,
      words: 4,
      lines: 2,
      bytes: getStringSizeInBytes("Hello 世界\nsecond line")
    });
    expect(getTextStatistics("")).toEqual({ characters: 0, words: 0, lines: 0, bytes: 0 });
  });

  it("formats byte sizes", () => {
    expect(formatBytes(512)).toBe("512 B");
    expect(formatBytes(2048)).toBe("2.0 KB");
  });
});
