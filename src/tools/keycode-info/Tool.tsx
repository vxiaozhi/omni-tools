import { useEffect, useState } from "react";
import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { CopyButton } from "../../plugin-runtime/ui";
import { describeKeyEvent, type KeyInfo } from "./logic";

export default function KeycodeInfoTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const [info, setInfo] = useState<KeyInfo | null>(null);
  useEffect(() => {
    const listener = (event: KeyboardEvent) => {
      event.preventDefault();
      setInfo(describeKeyEvent(event));
    };
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);
  const summary = info
    ? `Key: ${info.key}\nKeycode: ${info.keyCode}\nCode: ${info.code}\nLocation: ${info.location}\nModifiers: ${info.modifiers.join(" + ")}`
    : "";
  return (
    <div className="panel space-y-5 p-5 text-center">
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-10">
        <p className="text-3xl font-extrabold">{info?.key ?? "—"}</p>
        <p className="mt-2 text-sm text-slate-500">
          {zh ? "在工具区域按下任意键" : "Press any key to inspect it"}
        </p>
      </div>
      {info ? (
        <>
          <div className="grid grid-cols-1 gap-2 text-left sm:grid-cols-2">
            {[
              ["Key", info.key],
              ["Keycode", info.keyCode],
              ["Code", info.code],
              ["Location", info.location],
              ["Modifiers", info.modifiers.join(" + ") || "None"]
            ].map(([label, value]) => (
              <div key={String(label)} className="rounded-xl border border-slate-200 bg-white p-3">
                <p className="text-xs font-bold text-slate-500">{label}</p>
                <p className="font-mono">{value}</p>
              </div>
            ))}
          </div>
          <CopyButton value={summary} label={copy.copy} />
        </>
      ) : null}
    </div>
  );
}
