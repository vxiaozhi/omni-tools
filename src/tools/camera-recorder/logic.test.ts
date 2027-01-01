import { describe, expect, it } from "vitest";
import { cameraStatusCopy, hasCameraSupport } from "./logic";

describe("camera recorder", () => {
  it("checks media support", () => {
    expect(hasCameraSupport(undefined, undefined)).toBe(false);
    expect(
      hasCameraSupport(
        { getUserMedia: async () => new MediaStream() } as Pick<MediaDevices, "getUserMedia">,
        class {} as unknown as typeof MediaRecorder
      )
    ).toBe(true);
  });

  it("returns localized status copy", () => {
    expect(cameraStatusCopy(true, true)).toContain("宿主页");
    expect(cameraStatusCopy(false, false)).toContain("does not support");
  });
});
