import { describe, expect, it } from "vitest";
import { transformUrl } from "./logic";

describe("url encoder", () => {
  it("round-trips unicode text", () => {
    const encoded = transformUrl("hello 世界", "encode");
    expect(encoded).toEqual({ ok: true, value: "hello%20%E4%B8%96%E7%95%8C" });
    if (encoded.ok) expect(transformUrl(encoded.value, "decode")).toEqual({ ok: true, value: "hello 世界" });
  });

  it("reports malformed percent sequences", () => {
    expect(transformUrl("%E0%A4%A", "decode").ok).toBe(false);
  });
});
