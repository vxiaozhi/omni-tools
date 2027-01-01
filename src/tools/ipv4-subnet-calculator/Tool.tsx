import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, ErrorNotice } from "../../plugin-runtime/ui";
import { calculateSubnet, shiftSubnet } from "./logic";

export default function Ipv4SubnetCalculatorTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({ address: "192.168.0.1/24" });
  const result = calculateSubnet(state.address);
  const rows = result.ok
    ? [
        [zh ? "网络地址" : "Network address", result.value.networkAddress],
        [zh ? "网络掩码" : "Network mask", result.value.netmask],
        [zh ? "二进制掩码" : "Network mask in binary", result.value.netmaskBinary],
        ["CIDR", `/${result.value.cidr}`],
        [zh ? "反掩码" : "Wildcard mask", result.value.wildcardMask],
        [zh ? "网络大小" : "Network size", String(result.value.size)],
        [zh ? "首个地址" : "First address", result.value.first],
        [zh ? "最后地址" : "Last address", result.value.last],
        [zh ? "广播地址" : "Broadcast address", result.value.broadcast ?? (zh ? "无广播地址" : "No broadcast address")],
        [zh ? "IP 类别" : "IP class", result.value.ipClass ?? "Unknown"]
      ]
    : [];

  return (
    <div className="space-y-5">
      <div className="panel space-y-3 p-5">
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-slate-700">
            {zh ? "IPv4 地址（可带掩码）" : "IPv4 address with or without mask"}
          </span>
          <input
            className="field font-mono"
            value={state.address}
            placeholder="192.168.0.1/24"
            onChange={(event) => setState({ address: event.target.value })}
          />
        </label>
        {!result.ok ? <ErrorNotice message={result.error} /> : null}
      </div>
      {result.ok ? (
        <>
          <div className="panel overflow-hidden">
            <table className="w-full text-sm">
              <tbody>
                {rows.map(([label, value]) => (
                  <tr key={label} className="border-b border-slate-100 last:border-0">
                    <th className="w-1/2 bg-slate-50 p-3 text-left font-semibold text-slate-700">{label}</th>
                    <td className="flex items-center justify-between gap-2 p-3 font-mono">
                      <span className="break-all">{value}</span>
                      <CopyButton value={String(value)} label={copy.copy} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex justify-between gap-3">
            <button
              type="button"
              className="button-secondary"
              onClick={() => setState({ address: shiftSubnet(state.address, -1) })}
            >
              ← {zh ? "上一个网段" : "Previous block"}
            </button>
            <button
              type="button"
              className="button-secondary"
              onClick={() => setState({ address: shiftSubnet(state.address, 1) })}
            >
              {zh ? "下一个网段" : "Next block"} →
            </button>
          </div>
        </>
      ) : null}
    </div>
  );
}
