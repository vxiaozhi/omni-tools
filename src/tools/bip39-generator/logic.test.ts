import { describe, expect, it } from "vitest";
import { entropyToMnemonicSafe, mnemonicToEntropySafe, randomEntropyHex } from "./logic";

describe("bip39 generator", () => {
  it("round-trips a known zero entropy mnemonic", () => {
    const entropy = "00000000000000000000000000000000";
    const mnemonic = entropyToMnemonicSafe(entropy, "English");
    expect(mnemonic.ok).toBe(true);
    if (mnemonic.ok) {
      expect(mnemonic.value.startsWith("abandon abandon")).toBe(true);
      expect(mnemonicToEntropySafe(mnemonic.value, "English")).toEqual({ ok: true, value: entropy });
    }
  });

  it("generates 32 hex characters of random entropy", () => {
    expect(randomEntropyHex()).toMatch(/^[0-9a-f]{32}$/i);
  });
});
