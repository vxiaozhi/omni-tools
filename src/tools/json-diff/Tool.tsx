import type { ReactNode } from "react";
import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, ErrorNotice } from "../../plugin-runtime/ui";
import { diffJson, formatDifferenceValue, type Difference } from "./logic";

const colorForStatus: Record<Difference["status"], string> = {
  added: "text-emerald-700",
  removed: "text-rose-700",
  updated: "text-amber-700",
  unchanged: "text-slate-500",
  "children-updated": "text-sky-700"
};

function DiffNode({ diff, showKey = true }: { diff: Difference; showKey?: boolean }) {
  const label = showKey ? `${String(diff.key)}: ` : "";
  if ((diff.type === "object" || diff.type === "array") && diff.children) {
    const open = diff.type === "array" ? "[" : "{";
    const close = diff.type === "array" ? "]" : "}";
    return (
      <div className="font-mono text-xs leading-6">
        <span className={colorForStatus[diff.status]}>
          {label}
          {open}
        </span>
        <div className="ml-5 border-l border-slate-200 pl-3">
          {diff.children.map((child) => (
            <DiffNode key={child.key} diff={child} />
          ))}
        </div>
        <span className={colorForStatus[diff.status]}>{close}</span>
      </div>
    );
  }
  const marker =
    diff.status === "added" ? "+" : diff.status === "removed" ? "-" : diff.status === "updated" ? "~" : " ";
  return (
    <div className={`font-mono text-xs leading-6 ${colorForStatus[diff.status]}`}>
      {marker} {label}
      {diff.status === "updated"
        ? `${formatDifferenceValue(diff.oldValue)} -> ${formatDifferenceValue(diff.value)}`
        : formatDifferenceValue(diff.status === "removed" ? diff.oldValue : diff.value)}
    </div>
  );
}

function countChanges(diff: Difference): number {
  if (diff.children) return diff.children.reduce((sum, child) => sum + countChanges(child), 0);
  return diff.status === "unchanged" ? 0 : 1;
}

export default function JsonDiffTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({
    left: '{\n  "name": "it-tools",\n  "enabled": true\n}',
    right: '{\n  "name": "omni-tools",\n  "enabled": true,\n  "version": 1\n}',
    onlyDifferences: false
  });
  const result = diffJson(state.left, state.right, { onlyShowDifferences: state.onlyDifferences });
  const diffText = result.ok ? JSON.stringify(result.diff, null, 2) : "";

  let output: ReactNode;
  if (!result.ok) {
    output = <ErrorNotice message={result.error} />;
  } else if (result.diff.status === "unchanged") {
    output = <p className="text-sm text-emerald-700">{zh ? "两个 JSON 完全相同。" : "The JSON values are identical."}</p>;
  } else {
    output = <DiffNode diff={result.diff} showKey={false} />;
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {(["left", "right"] as const).map((side) => (
          <label key={side} className="panel block space-y-2 p-4">
            <span className="text-sm font-semibold text-slate-700">
              {side === "left"
                ? zh ? "原始 JSON" : "First JSON"
                : zh ? "对比 JSON" : "JSON to compare"}
            </span>
            <textarea
              className="field min-h-64 font-mono text-xs"
              value={state[side]}
              placeholder={zh ? "粘贴 JSON…" : "Paste JSON here…"}
              onChange={(event) => setState({ ...state, [side]: event.target.value })}
            />
          </label>
        ))}
      </div>
      <div className="panel space-y-4 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="flex items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              checked={state.onlyDifferences}
              onChange={(event) => setState({ ...state, onlyDifferences: event.target.checked })}
            />
            {zh ? "仅显示差异" : "Only show differences"}
          </label>
          {result.ok ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-500">
                {zh ? `${countChanges(result.diff)} 处差异` : `${countChanges(result.diff)} changes`}
              </span>
              <CopyButton value={diffText} label={copy.copy} />
            </div>
          ) : null}
        </div>
        <div className="overflow-auto rounded-xl border border-slate-200 bg-slate-50 p-4">{output}</div>
      </div>
    </div>
  );
}
