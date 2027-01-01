import { useEffect, useState } from "react";
import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { DownloadButton, ErrorNotice, Field } from "../../plugin-runtime/ui";
import { dataUrlPayload, generateQrDataUrl, qrErrorMessage, type QrErrorLevel } from "./logic";

const levelOptions: QrErrorLevel[] = ["low", "medium", "quartile", "high"];

export default function QrCodeGeneratorTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({
    text: "https://it-tools.tech",
    foreground: "#000000",
    background: "#ffffff",
    level: "medium" as QrErrorLevel
  });
  const [dataUrl, setDataUrl] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setError("");
    void generateQrDataUrl(state.text, {
      foreground: state.foreground,
      background: state.background,
      level: state.level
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
  }, [state.text, state.foreground, state.background, state.level]);

  return (
    <div className="panel grid grid-cols-1 gap-5 p-5 lg:grid-cols-2">
      <div className="space-y-4">
        <Field label={zh ? "文本或链接" : "Text"}>
          <textarea
            className="field min-h-28"
            value={state.text}
            placeholder={zh ? "输入链接或文本…" : "Your link or text…"}
            onChange={(event) => setState({ ...state, text: event.target.value })}
          />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label={zh ? "前景色" : "Foreground color"}>
            <input
              className="field h-12 p-1"
              type="color"
              value={state.foreground}
              onChange={(event) => setState({ ...state, foreground: event.target.value })}
            />
          </Field>
          <Field label={zh ? "背景色" : "Background color"}>
            <input
              className="field h-12 p-1"
              type="color"
              value={state.background}
              onChange={(event) => setState({ ...state, background: event.target.value })}
            />
          </Field>
        </div>
        <Field label={zh ? "容错级别" : "Error resistance"}>
          <select
            className="field"
            value={state.level}
            onChange={(event) => setState({ ...state, level: event.target.value as QrErrorLevel })}
          >
            {levelOptions.map((option) => (
              <option key={option} value={option}>
                {zh
                  ? { low: "低", medium: "中", quartile: "较高", high: "高" }[option]
                  : option}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <div className="flex min-h-72 flex-col items-center justify-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
        {error ? <ErrorNotice message={error} /> : null}
        {dataUrl ? (
          <>
            <img src={dataUrl} alt="QR code preview" className="h-56 w-56 rounded-lg bg-white p-2" />
            <DownloadButton
              value={dataUrlPayload(dataUrl)}
              filename="qr-code.png"
              mimeType="image/png"
              encoding="base64"
              label={zh ? "下载二维码" : "Download QR code"}
            />
          </>
        ) : (
          <p className="text-sm text-slate-500">{zh ? "输入文本后生成二维码。" : "Enter text to generate a QR code."}</p>
        )}
        <span className="sr-only">{copy.download}</span>
      </div>
    </div>
  );
}
