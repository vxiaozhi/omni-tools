import { describe, expect, it } from "vitest";
import { buildWifiQrText, escapeWifiValue } from "./logic";

describe("wifi qr code generator", () => {
  it("escapes reserved wifi qr characters", () => {
    expect(escapeWifiValue('a;b,c:"d')).toBe('a\\;b\\,c\\:\\"d');
  });

  it("builds WPA and open network payloads", () => {
    expect(
      buildWifiQrText({
        ssid: "Office",
        password: "secret",
        encryption: "WPA",
        eapMethod: "PEAP",
        isHiddenSsid: false,
        eapAnonymous: false,
        eapIdentity: "",
        eapPhase2Method: "None"
      })
    ).toBe("WIFI:S:Office;T:WPA;P:secret;;");
    expect(
      buildWifiQrText({
        ssid: "Guest",
        password: "",
        encryption: "nopass",
        eapMethod: "PEAP",
        isHiddenSsid: true,
        eapAnonymous: false,
        eapIdentity: "",
        eapPhase2Method: "None"
      })
    ).toBe("WIFI:S:Guest;H:true;;");
  });
});
