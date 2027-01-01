import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton } from "../../plugin-runtime/ui";
import { computeChmodOctal, computeChmodSymbolic, type ChmodGroup, type ChmodScope } from "./logic";

const groups: { key: ChmodGroup; label: string }[] = [
  { key: "owner", label: "Owner" },
  { key: "group", label: "Group" },
  { key: "public", label: "Public" }
];
const scopes: { key: ChmodScope; label: string }[] = [
  { key: "read", label: "Read" },
  { key: "write", label: "Write" },
  { key: "execute", label: "Execute" }
];

export default function ChmodCalculatorTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({
    permissions: {
      owner: { read: true, write: true, execute: true },
      group: { read: true, write: true, execute: false },
      public: { read: true, write: false, execute: false }
    }
  });
  const octal = computeChmodOctal(state.permissions);
  const symbolic = computeChmodSymbolic(state.permissions);
  const command = `chmod ${octal} <file>`;

  return (
    <div className="panel mx-auto max-w-3xl space-y-5 p-5">
      <div className="overflow-x-auto">
        <table className="w-full text-center text-sm">
          <thead>
            <tr>
              <th className="p-2 text-left">{zh ? "权限" : "Permission"}</th>
              {groups.map((group) => (
                <th key={group.key} className="p-2">{group.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {scopes.map((scope) => (
              <tr key={scope.key} className="border-t border-slate-200">
                <td className="p-3 text-left font-medium">{scope.label}</td>
                {groups.map((group) => (
                  <td key={group.key} className="p-3">
                    <input
                      type="checkbox"
                      aria-label={`${group.label} ${scope.label}`}
                      checked={state.permissions[group.key][scope.key]}
                      onChange={(event) =>
                        setState({
                          permissions: {
                            ...state.permissions,
                            [group.key]: {
                              ...state.permissions[group.key],
                              [scope.key]: event.target.checked
                            }
                          }
                        })
                      }
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm text-slate-500">{zh ? "八进制" : "Octal"}</p>
          <div className="mt-2 flex items-center justify-between gap-3">
            <output className="font-mono text-3xl font-bold">{octal}</output>
            <CopyButton value={octal} label={copy.copy} />
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm text-slate-500">{zh ? "符号表示" : "Symbolic"}</p>
          <div className="mt-2 flex items-center justify-between gap-3">
            <output className="font-mono text-2xl font-bold">{symbolic}</output>
            <CopyButton value={symbolic} label={copy.copy} />
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 rounded-xl bg-slate-900 p-4 text-slate-100">
        <code className="font-mono text-sm">{command}</code>
        <CopyButton value={command} label={zh ? "复制命令" : "Copy command"} />
      </div>
    </div>
  );
}
