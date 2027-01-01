import { useEffect, useState } from "react";
import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, DownloadButton, ErrorNotice, Field } from "../../plugin-runtime/ui";
import { dataUrlPayload, generateQrDataUrl, qrErrorMessage } from "../qr-code-generator/logic";
import { buildWifiQrText, EAP_METHODS, WIFI_ENCRYPTIONS, type EapMethod, type WifiEncryption } from "./logic";

export default function WifiQrCodeGeneratorTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({
    ssid: "",
    password: "",
    encryption: "WPA" as WifiEncryption,
    eapMethod: "PEAP" as EapMethod,
    isHiddenSsid: false,
    eapAnonymous: false,
    eapIdentity: "",
    eapPhase2Method: "None" as "None" | "MSCHAPV2",
    foreground: "#000000",
    background: "#ffffff"
  });
  const text = buildWifiQrText(state);
  const [dataUrl, setDataUrl] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setError("");
    void generateQrDataUrl(text, {
      foreground: state.foreground,
      background: state.background,
      level: "medium"
    })
      .then((next) => {
        if (active) setDataUrl(next);
      })
      .catch((failure) => {
        if (active) {
          setDataUrl("");
          setError(qrErrorMessage(failure));
        }
      });
    return () => {
      active = false;
    };
  }, [text, state.foreground, state.background]);

  return (
    <div className="panel grid grid-cols-1 gap-6 p-5 lg:grid-cols-2">
      <div className="space-y-4">
        <Field label={zh ? "加密方式" : "Encryption method"}>
          <select
            className="field"
            value={state.encryption}
            onChange={(event) =>
              setState({ ...state, encryption: event.target.value as WifiEncryption })
            }
          >
            {WIFI_ENCRYPTIONS.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </Field>
        <Field label="SSID">
          <input
            className="field"
            value={state.ssid}
            placeholder={zh ? "WiFi 名称…" : "Your WiFi SSID…"}
            onChange={(event) => setState({ ...state, ssid: event.target.value })}
          />
        </Field>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={state.isHiddenSsid}
            onChange={(event) => setState({ ...state, isHiddenSsid: event.target.checked })}
          />
          {zh ? "隐藏 SSID" : "Hidden SSID"}
        </label>
        {state.encryption !== "nopass" ? (
          <Field label={zh ? "密码" : "Password"}>
            <input
              className="field"
              type="password"
              value={state.password}
              placeholder={zh ? "WiFi 密码…" : "Your WiFi password…"}
              onChange={(event) => setState({ ...state, password: event.target.value })}
            />
          </Field>
        ) : null}
        {state.encryption === "WPA2-EAP" ? (
          <>
            <Field label={zh ? "EAP 方法" : "EAP method"}>
              <select
                className="field"
                value={state.eapMethod}
                onChange={(event) =>
                  setState({ ...state, eapMethod: event.target.value as EapMethod })
                }
              >
                {EAP_METHODS.map((method) => (
                  <option key={method} value={method}>
                    {method}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={zh ? "身份" : "Identity"}>
              <input
                className="field"
                value={state.eapIdentity}
                onChange={(event) => setState({ ...state, eapIdentity: event.target.value })}
              />
            </Field>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={state.eapAnonymous}
                onChange={(event) => setState({ ...state, eapAnonymous: event.target.checked })}
              />
              {zh ? "匿名身份" : "Anonymous identity"}
            </label>
            <Field label={zh ? "EAP 第二阶段方法" : "EAP phase 2 method"}>
              <select
                className="field"
                value={state.eapPhase2Method}
                onChange={(event) =>
                  setState({
                    ...state,
                    eapPhase2Method: event.target.value as "None" | "MSCHAPV2"
                  })
                }
              >
                <option value="None">None</option>
                <option value="MSCHAPV2">MSCHAPV2</option>
              </select>
            </Field>
          </>
        ) : null}
        <div className="grid grid-cols-2 gap-3">
          <Field label={zh ? "前景色" : "Foreground"}>
            <input
              type="color"
              className="field h-12 p-1"
              value={state.foreground}
              onChange={(event) => setState({ ...state, foreground: event.target.value })}
            />
          </Field>
          <Field label={zh ? "背景色" : "Background"}>
            <input
              type="color"
              className="field h-12 p-1"
              value={state.background}
              onChange={(event) => setState({ ...state, background: event.target.value })}
            />
          </Field>
        </div>
      </div>
      <div className="flex min-h-72 flex-col items-center justify-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
        {error ? <ErrorNotice message={error} /> : null}
        {dataUrl ? (
          <>
            <img src={dataUrl} alt="WiFi QR code preview" className="h-64 w-64 rounded-lg bg-white p-2" />
            <div className="flex flex-wrap justify-center gap-2">
              <CopyButton value={text} label={copy.copy} />
              <DownloadButton
                value={dataUrlPayload(dataUrl)}
                filename="wifi-qr-code.png"
                mimeType="image/png"
                encoding="base64"
                label={copy.download}
              />
            </div>
          </>
        ) : (
          <p className="text-center text-sm text-slate-500">
            {zh ? "填写 SSID 和密码后生成 WiFi 二维码。" : "Fill in the SSID and password to generate a WiFi QR code."}
          </p>
        )}
      </div>
    </div>
  );
}
