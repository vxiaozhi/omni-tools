import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton } from "../../plugin-runtime/ui";
import { diffLines, diffStats, formatTextDiff } from "./logic";

export default function TextDiffTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({
    before: "original text",
    after: "modified text",
    hideUnchanged: false
  });
  const lines = diffLines(state.before, state.after);
  const stats = diffStats(lines);
  const unified = formatTextDiff(lines.filter((line) => !state.hideUnchanged || line.type !== "same"));
  const color =
    state.hideUnchanged && lines.some((line) => line.type !== "same")
      ? "text-slate-600"
      : "text-slate-600";
  const visibleLines = lines.filter((line) => !state.hideUnchanged || line.type !== "same");

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <label className="panel block space-y-2 p-4">
          <span className="text-sm font-semibold text-slate-700">{zh ? "原始文本" : "Original text"}</span>
          <textarea
            className="field min-h-56 font-mono text-xs"
            value={state.before}
            spellCheck={false}
            onChange={(event) => setState({ ...state, before: event.target.value })}
          />
        </label>
        <label className="panel block space-y-2 p-4">
          <span className="text-sm font-semibold text-slate-700">{zh ? "修改后文本" : "Modified text"}</span>
          <textarea
            className="field min-h-56 font-mono text-xs"
            value={state.after}
            spellCheck={false}
            onChange={(event) => setState({ ...state, after: event.target.value })}
          />
        </label>
      </div>
      <section className="panel space-y-4 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <h2 className="font-bold">{zh ? "差异" : "Difference"}</h2>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
              +{stats.added}
            </span>
            <span className="rounded-full bg-rose-50 px-2 py-0.5 text-xs font-semibold text-rose-700">
              -{stats.removed}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={state.hideUnchanged}
                onChange={(event) => setState({ ...state, hideUnchanged: event.target.checked })}
              />
              {zh ? "隐藏未修改内容" : "Hide unchanged"}
            </label>
            <CopyButton value={unified} label={copy.copy} />
          </div>
        </div>
        <pre className={`min-h-56 overflow-auto whitespace-pre-wrap break-all rounded-xl bg-slate-950 p-4 font-mono text-xs leading-6 ${color}`}>
          {visibleLines.length === 0 ? (
            <span className="text-slate-400">{zh ? "文本完全相同。" : "The texts are identical."}</span>
          ) : (
            visibleLines.map((line, index) => (
              <span
                key={`${index}-${line.value}`}
                className={
                  line.type === "added"
                    ? "block bg-emerald-950/60 text-emerald-300"
                    : line.type === "removed"
                      ? "block bg-rose-950/60 text-rose-300"
                      : "block"
                }
              >
                {line.type === "added" ? "+ " : line.type === "removed" ? "- " : "  "}
                {line.value || " "}
              </span>
            ))
          )}
        </pre>
      </section>
    </div>
  );
}
