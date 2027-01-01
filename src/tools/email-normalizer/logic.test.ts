import { describe, expect, it } from "vitest";
import { normalizeEmailList } from "./logic";

describe("email normalizer", () => {
  it("normalizes supported providers and preserves failures", () => {
    expect(normalizeEmailList("User.Name+tag@gmail.com\nnot-an-email")).toBe(
      "username@gmail.com\nUnable to parse email: not-an-email"
    );
  });
});
