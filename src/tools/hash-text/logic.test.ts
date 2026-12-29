import { describe, expect, it } from "vitest";
import { hashText } from "./logic";

describe("text hash", () => {
  it("matches standard SHA-256 vectors", async () => {
    await expect(hashText("abc", "SHA-256")).resolves.toBe(
      "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"
    );
  });

  it("supports SHA-512 and UTF-8", async () => {
    const digest = await hashText("你好", "SHA-512");
    expect(digest).toHaveLength(128);
  });
});
