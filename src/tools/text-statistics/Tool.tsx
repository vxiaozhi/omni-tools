import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { Field } from "../../plugin-runtime/ui";
import { formatBytes, getTextStatistics } from "./logic";

export default function TextStatisticsTool() {
  const locale = usePluginLocale();
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({ text: "" });
  const stats = getTextStatistics(state.text);
  const cards = [
    [zh ? "字符数" : "Character count", String(stats.characters)],
    [zh ? "词数" : "Word count", String(stats.words)],
    [zh ? "行数" : "Line count", String(stats.lines)],
    [zh ? "字节大小" : "Byte size", formatBytes(stats.bytes)]
  ];

  return (
    <div className="panel space-y-5 p-5">
      <Field label={zh ? "文本" : "Text"}>
        <textarea
          className="field min-h-56"
          value={state.text}
          placeholder={zh ? "输入或粘贴文本…" : "Your text…"}
          onChange={(event) => setState({ text: event.target.value })}
        />
      </Field>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {cards.map(([label, value]) => (
          <div key={label} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
            <output className="mt-2 block font-mono text-2xl font-bold text-slate-900">{value}</output>
          </div>
        ))}
      </div>
    </div>
  );
}
