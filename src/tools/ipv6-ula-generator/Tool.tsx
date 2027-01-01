import { useMemo } from "react";
import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, ErrorNotice } from "../../plugin-runtime/ui";
import { generateIpv6Ula } from "./logic";

export default function Ipv6UlaGeneratorTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({ mac: "20:37:06:12:34:56" });
  const result = useMemo(() => generateIpv6Ula(state.mac), [state.mac]);

  return (
    <div className="panel mx-auto max-w-3xl space-y-5 p-5">
      <div className="rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm leading-6 text-sky-900">
        {zh
          ? "按照 IETF 建议的方法，将当前时间戳与 MAC 地址拼接后做 SHA1，并取低 40 位生成随机 ULA。"
          : "Uses the IETF method: SHA-1 hash of the current timestamp plus the MAC address, taking the lower 40 bits as the random ULA."}
      </div>
      <label className="block space-y-1.5">
        <span className="text-sm font-semibold text-slate-700">{zh ? "MAC 地址" : "MAC address"}</span>
        <input
          className="field font-mono"
          value={state.mac}
          placeholder="20:37:06:12:34:56"
          onChange={(event) => setState({ mac: event.target.value })}
        />
      </label>
      {!result ? <ErrorNotice message={zh ? "请输入有效的 MAC 地址。" : "Enter a valid MAC address."} /> : null}
      {result ? (
        <div className="divide-y divide-slate-100 rounded-xl border border-slate-200">
          {(
            [
              [zh ? "IPv6 ULA" : "IPv6 ULA", result.ula],
              [zh ? "首个可路由块" : "First routable block", result.firstRoutableBlock],
              [zh ? "最后一个可路由块" : "Last routable block", result.lastRoutableBlock]
            ] as const
          ).map(([label, value]) => (
            <div key={label} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <span className="text-sm font-semibold text-slate-700">{label}</span>
              <div className="flex items-center gap-2">
                <code className="font-mono text-sm">{value}</code>
                <CopyButton value={value} label={copy.copy} />
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
