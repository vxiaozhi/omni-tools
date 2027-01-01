export const WIFI_ENCRYPTIONS = ["nopass", "WPA", "WEP", "WPA2-EAP"] as const;
export type WifiEncryption = (typeof WIFI_ENCRYPTIONS)[number];

export const EAP_METHODS = [
  "MD5",
  "POTP",
  "GTC",
  "TLS",
  "IKEv2",
  "SIM",
  "AKA",
  "AKA'",
  "TTLS",
  "PWD",
  "LEAP",
  "PSK",
  "FAST",
  "TEAP",
  "EKE",
  "NOOB",
  "PEAP"
] as const;
export type EapMethod = (typeof EAP_METHODS)[number];

export interface WifiQrOptions {
  ssid: string;
  password: string;
  encryption: WifiEncryption;
  eapMethod: EapMethod;
  isHiddenSsid: boolean;
  eapAnonymous: boolean;
  eapIdentity: string;
  eapPhase2Method: "None" | "MSCHAPV2";
}

export function escapeWifiValue(value: string): string {
  return value.replace(/([\\;,:"])/g, "\\$1");
}

export function buildWifiQrText(options: WifiQrOptions): string {
  const {
    ssid,
    password,
    encryption,
    eapMethod,
    isHiddenSsid,
    eapAnonymous,
    eapIdentity,
    eapPhase2Method
  } = options;
  if (!ssid) return "";
  if (encryption === "nopass") {
    return `WIFI:S:${escapeWifiValue(ssid)};${isHiddenSsid ? "H:true;" : ""};`;
  }
  if (encryption !== "WPA2-EAP") {
    if (!password) return "";
    return `WIFI:S:${escapeWifiValue(ssid)};T:${encryption};P:${escapeWifiValue(password)};${
      isHiddenSsid ? "H:true;" : ""
    };`;
  }
  if (!password || (!eapIdentity && !eapAnonymous)) return "";
  if (eapMethod === "PEAP" && !eapPhase2Method) return "";
  const identity = eapAnonymous ? "A:anon" : `I:${escapeWifiValue(eapIdentity)}`;
  const phase2 = eapPhase2Method !== "None" ? `PH2:${eapPhase2Method};` : "";
  return `WIFI:S:${escapeWifiValue(ssid)};T:WPA2-EAP;P:${escapeWifiValue(password)};E:${eapMethod};${phase2}${identity};${
    isHiddenSsid ? "H:true;" : ""
  };`;
}
