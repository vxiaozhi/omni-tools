import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton } from "../../plugin-runtime/ui";
import { isValidMac } from "../_shared/mac";
import { lookupMacVendor } from "./logic";

export default function MacAddressLookupTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({ mac: "20:37:06:12:34:56" });
  const valid = isValidMac(state.mac);
  const vendor = lookupMacVendor(state.mac);
  return (
    <div className="panel mx-auto max-w-3xl space-y-5 p-5">
      <label className="block space-y-1.5">
        <span className="text-sm font-semibold text-slate-700">{zh ? "MAC 地址" : "MAC address"}</span>
        <input
          className="field font-mono text-lg"
          value={state.mac}
          placeholder="20:37:06:12:34:56"
          onChange={(event) => setState({ mac: event.target.value })}
        />
        {!valid ? (
          <span className="block text-xs text-rose-600">
            {zh ? "请输入 6 字节 MAC 地址。" : "Enter a 6-byte MAC address."}
          </span>
        ) : null}
      </label>
      <div className="space-y-2">
        <p className="text-sm font-semibold text-slate-700">{zh ? "厂商信息" : "Vendor info"}</p>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          {vendor ? (
            <div className="space-y-1 text-sm leading-6">
              {vendor.split("\n").map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          ) : (
            <p className="text-sm italic text-slate-500">
              {valid
                ? zh ? "未知厂商" : "Unknown vendor for this address"
                : zh ? "等待输入有效的 MAC 地址" : "Waiting for a valid MAC address"}
            </p>
          )}
        </div>
      </div>
      <div className="flex justify-center">
        {vendor ? <CopyButton value={vendor} label={zh ? "复制厂商信息" : "Copy vendor info"} /> : null}
        <span className="sr-only">{copy.copy}</span>
      </div>
    </div>
  );
}
