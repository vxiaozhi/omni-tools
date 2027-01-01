import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, DownloadButton, Field } from "../../plugin-runtime/ui";
import { convertColor } from "./logic";

export default function ColorConverterTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({ input: "#176fca" });
  const result = convertColor(state.input);
  const summary = result.valid ? [result.hex, result.rgb, result.hsl, result.hsv].join("\n") : "";
  return (
    <div className="panel space-y-5 p-5">
      <Field label={zh ? "颜色值" : "Color value"} hint="HEX / RGB / HSL">
        <input
          className="field font-mono"
          value={state.input}
          onChange={(event) => setState({ input: event.target.value })}
        />
      </Field>
      {result.valid ? (
        <>
          <div className="h-24 rounded-2xl border border-slate-200" style={{ backgroundColor: result.hex }} />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              ["HEX", result.hex],
              ["RGB", result.rgb],
              ["HSL", result.hsl],
              ["HSV", result.hsv]
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{label}</p>
                <p className="mt-1 font-mono text-sm">{value}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <CopyButton value={summary} label={copy.copy} />
            <DownloadButton value={summary} filename="color.txt" label={copy.download} />
          </div>
        </>
      ) : (
        <p className="text-sm text-rose-700">{zh ? "请输入有效颜色。" : "Enter a valid color."}</p>
      )}
    </div>
  );
}
