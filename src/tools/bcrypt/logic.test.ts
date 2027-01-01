import { describe, expect, it } from "vitest";
import { compareBcrypt, hashBcrypt } from "./logic";

describe("bcrypt", () => {
  it("hashes and verifies a password", () => {
    const hash = hashBcrypt("correct horse", 4);
    expect(hash).toMatch(/^\$2[aby]\$/);
    expect(compareBcrypt("correct horse", hash)).toBe(true);
    expect(compareBcrypt("wrong", hash)).toBe(false);
  });

  it("validates rounds", () => {
    expect(() => hashBcrypt("x", 2)).toThrow(RangeError);
  });
});
