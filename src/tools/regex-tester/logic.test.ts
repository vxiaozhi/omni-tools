import { describe, expect, it } from "vitest";
import { buildRegexFlags, generateRegexSample, matchRegex, validateRegex } from "./logic";

describe("regex tester", () => {
  const options = {
    global: true,
    ignoreCase: false,
    multiline: false,
    dotAll: false,
    unicode: true,
    unicodeSets: false
  };

  it("builds flags and validates patterns", () => {
    expect(buildRegexFlags(options)).toBe("dgu");
    expect(validateRegex("(unclosed")).not.toBeNull();
  });

  it("finds matches, captures and named groups", () => {
    const matches = matchRegex("(?<word>[a-z]+)-(?<num>\\d+)", "abc-12 xyz-3", "dg");
    expect(matches).toHaveLength(2);
    expect(matches[0].groups.find((group) => group.name === "word")?.value).toBe("abc");
    expect(matches[1].captures[1]?.value).toBe("3");
  });

  it("generates a sample matching string", () => {
    expect(generateRegexSample("[a-z]{4}-\\d{2}")).toMatch(/^[a-z]{4}-\d{2}$/);
  });
});
