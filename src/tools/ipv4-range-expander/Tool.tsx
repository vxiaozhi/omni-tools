import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, ErrorNotice } from "../../plugin-runtime/ui";
import { calculateCidr } from "./logic";

export default function Ipv4RangeExpanderTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({
    startIp: "192.168.1.1",
    endIp: "192.168.6.255"
  });
  const result = calculateCidr(state.startIp, state.endIp);
  const rows = result.ok
    ? [
        [zh ? "起始地址" : "Start address", state.startIp, result.value.newStart],
        [zh ? "结束地址" : "End address", state.endIp, result.value.newEnd],
        [zh ? "范围内地址数" : "Addresses in range", String(result.value.oldSize), String(result.value.newSize)],
        ["CIDR", "", result.value.newCidr]
      ]
    : [];

  return (
    <div className="space-y-5">
      <div className="panel grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-slate-700">{zh ? "起始地址" : "Start address"}</span>
          <input
            className="field font-mono"
            value={state.startIp}
            onChange={(event) => setState({ ...state, startIp: event.target.value })}
          />
        </label>
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-slate-700">{zh ? "结束地址" : "End address"}</span>
          <input
            className="field font-mono"
            value={state.endIp}
            onChange={(event) => setState({ ...state, endIp: event.target.value })}
          />
        </label>
        <div className="sm:col-span-2">
          <button
            type="button"
            className="button-secondary"
            onClick={() => setState({ startIp: state.endIp, endIp: state.startIp })}
          >
            ⇄ {zh ? "交换起始与结束地址" : "Switch start and end"}
          </button>
        </div>
      </div>
      {!result.ok ? <ErrorNotice message={result.error} /> : null}
      {result.ok ? (
        <div className="panel overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="p-3" />
                <th className="p-3">{zh ? "原值" : "Old value"}</th>
                <th className="p-3">{zh ? "新值" : "New value"}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, oldValue, newValue]) => (
                <tr key={label} className="border-t border-slate-100">
                  <th className="p-3 font-semibold text-slate-700">{label}</th>
                  <td className="p-3 font-mono">
                    {oldValue ? (
                      <span className="inline-flex items-center gap-2">
                        {oldValue}
                        <CopyButton value={oldValue} label={copy.copy} />
                      </span>
                    ) : "—"}
                  </td>
                  <td className="p-3 font-mono">
                    <span className="inline-flex items-center gap-2">
                      {newValue}
                      <CopyButton value={newValue} label={copy.copy} />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}
