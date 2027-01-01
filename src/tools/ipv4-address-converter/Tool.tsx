import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, ErrorNotice } from "../../plugin-runtime/ui";
import { convertIpv4 } from "./logic";

export default function Ipv4AddressConverterTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({ input: "192.168.1.1" });
  const result = convertIpv4(state.input);
  const rows = result.ok
    ? [
        [zh ? "十进制" : "Decimal", result.value.decimal],
        [zh ? "十六进制" : "Hexadecimal", result.value.hexadecimal],
        [zh ? "二进制" : "Binary", result.value.binary],
        ["IPv6", result.value.ipv6],
        [zh ? "IPv6（短格式）" : "IPv6 (short)", result.value.ipv6Short]
      ]
    : [];
  return (
    <div className="space-y-5">
      <div className="panel space-y-3 p-5">
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-slate-700">{zh ? "IPv4 地址" : "IPv4 address"}</span>
          <input
            className="field font-mono"
            value={state.input}
            placeholder="192.168.1.1"
            onChange={(event) => setState({ input: event.target.value })}
          />
        </label>
        {!result.ok ? <ErrorNotice message={result.error} /> : null}
      </div>
      {result.ok ? (
        <div className="panel divide-y divide-slate-100">
          {rows.map(([label, value]) => (
            <div key={label} className="flex items-center justify-between gap-3 p-4">
              <span className="text-sm font-semibold text-slate-700">{label}</span>
              <div className="flex min-w-0 items-center gap-2">
                <code className="break-all font-mono text-sm">{value}</code>
                <CopyButton value={String(value)} label={copy.copy} />
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
