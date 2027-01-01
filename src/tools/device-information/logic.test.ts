import { describe, expect, it } from "vitest";
import { getDeviceInformation } from "./logic";

describe("device information", () => {
  it("collects browser-visible fields", () => {
    const info = getDeviceInformation();
    expect(typeof info.userAgent).toBe("string");
    expect(info.languages.length).toBeGreaterThan(0);
    expect(info.timezone).toBeTruthy();
  });
});
