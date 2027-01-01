import { describe, expect, it } from "vitest";
import { describeKeyEvent } from "./logic";

describe("keycode info", () => {
  it("describes keyboard event fields", () => {
    const event = new KeyboardEvent("keydown", { key: "A", code: "KeyA", shiftKey: true });
    const info = describeKeyEvent(event);
    expect(info.key).toBe("A");
    expect(info.code).toBe("KeyA");
    expect(info.modifiers).toContain("Shift");
  });
});
