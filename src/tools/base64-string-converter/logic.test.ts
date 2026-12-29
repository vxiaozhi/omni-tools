import { describe, expect, it } from "vitest";
import { transformBase64 } from "./logic";

describe("base64 converter", () => {
  it("round-trips UTF-8 and emoji", () => {
    const input = "Hello 世界 👋";
    const encoded = transformBase64(input, "encode");
    expect(encoded.ok).toBe(true);
    if (encoded.ok) expect(transformBase64(encoded.value, "decode")).toEqual({ ok: true, value: input });
  });

  it("rejects malformed Base64", () => {
    expect(transformBase64("not%%%base64", "decode").ok).toBe(false);
  });
});
