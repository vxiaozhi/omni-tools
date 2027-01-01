import { useEffect, useState } from "react";
import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, DownloadButton, ErrorNotice, Field } from "../../plugin-runtime/ui";
import { FONT_NAMES, renderAsciiText } from "./logic";

export default function AsciiTextDrawerTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({
    input: "Ascii ART",
    font: "Standard",
    width: 80
  });
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    let active = true;
    setProcessing(true);
    setError("");
    void renderAsciiText(state.input, state.font, state.width)
      .then((next) => {
        if (active) setOutput(next);
      })
      .catch((failure) => {
        if (active) {
          setOutput("");
          setError(failure instanceof Error ? failure.message : "Unable to render text");
        }
      })
      .finally(() => {
        if (active) setProcessing(false);
      });
    return () => {
      active = false;
    };
  }, [state.input, state.font, state.width]);

  return (
    <div className="panel mx-auto max-w-4xl space-y-5 p-5">
      <Field label={zh ? "文本" : "Your text"}>
        <textarea
          className="field min-h-24"
          value={state.input}
          placeholder={zh ? "输入要绘制的文本…" : "Your text to draw"}
          onChange={(event) => setState({ ...state, input: event.target.value })}
        />
      </Field>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label={zh ? "字体" : "Font"}>
          <select
            className="field"
            value={state.font}
            onChange={(event) => setState({ ...state, font: event.target.value })}
          >
            {FONT_NAMES.map((font) => (
              <option key={font} value={font}>
                {font}
              </option>
            ))}
          </select>
        </Field>
        <Field label={zh ? "宽度" : "Width"}>
          <input
            className="field"
            type="number"
            min={1}
            max={10000}
            value={state.width}
            onChange={(event) =>
              setState({ ...state, width: Math.min(10000, Math.max(1, Number(event.target.value) || 80)) })
            }
          />
        </Field>
      </div>
      {error ? <ErrorNotice message={error} /> : null}
      <div className="min-h-56 overflow-auto rounded-xl border border-slate-200 bg-slate-950 p-4 text-slate-100">
        {processing ? (
          <p className="text-sm text-slate-400">{zh ? "渲染中…" : "Rendering…"}</p>
        ) : (
          <pre className="min-w-max font-mono text-xs leading-5">{output}</pre>
        )}
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <CopyButton value={output} label={copy.copy} />
        <DownloadButton value={output} filename="ascii-art.txt" label={copy.download} />
      </div>
    </div>
  );
}
