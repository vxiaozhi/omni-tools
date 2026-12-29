import { describe, expect, it } from "vitest";
import { convertDateTime } from "./logic";

describe("timestamp converter", () => {
  it("converts Unix seconds and milliseconds", () => {
    const seconds = convertDateTime("1700000000");
    const milliseconds = convertDateTime("1700000000000");
    expect(seconds.ok && seconds.value.iso).toBe("2023-11-14T22:13:20.000Z");
    expect(milliseconds.ok && milliseconds.value.epochSeconds).toBe(1700000000);
  });

  it("reports invalid values", () => {
    expect(convertDateTime("not-a-date").ok).toBe(false);
    expect(convertDateTime("").ok).toBe(false);
  });
});
