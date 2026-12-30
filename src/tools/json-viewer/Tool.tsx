import { useMemo } from "react";
import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, DownloadButton, ErrorNotice, Field, LoadFileButton } from "../../plugin-runtime/ui";
import { transformJson, type JsonMode } from "./logic";

export default function JsonViewerTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const { state, setState } = usePluginShareState<{ input: string; mode: JsonMode; indent: number }>({
    input: "{\"hello\":\"world\",\"local\":true}",
    mode: "format",
    indent: 2
  });
  const result = useMemo(() => transformJson(state.input, state.mode, state.indent), [state]);

  return (
    <div className="panel grid grid-cols-1 gap-5 p-5 lg:grid-cols-2">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-bold">{copy.input}</h2>
          <div className="flex gap-2">
            <button
              type="button"
              className={state.mode === "format" ? "button-primary" : "button-secondary"}
              onClick={() => setState({ ...state, mode: "format" })}
            >
              {copy.format}
            </button>
            <button
              type="button"
              className={state.mode === "minify" ? "button-primary" : "button-secondary"}
              onClick={() => setState({ ...state, mode: "minify" })}
            >
              {copy.minify}
            </button>
          </div>
        </div>
        <textarea
          className="field min-h-96 font-mono text-xs leading-6"
          value={state.input}
          spellCheck={false}
          onChange={(event) => setState({ ...state, input: event.target.value })}
        />
        <div className="flex items-center gap-3">
          {state.mode === "format" ? (
            <Field label={copy.indent}>
              <select
                className="field !w-28"
                value={state.indent}
                onChange={(event) => setState({ ...state, indent: Number(event.target.value) })}
              >
                <option value={2}>2</option>
                <option value={4}>4</option>
              </select>
            </Field>
          ) : null}
          <LoadFileButton
            label={copy.loadFile}
            accept="application/json,.json,text/plain"
            onText={(input) => setState({ ...state, input })}
          />
          <button type="button" className="button-secondary self-end" onClick={() => setState({ ...state, input: "" })}>
            {copy.clear}
          </button>
        </div>
      </div>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-bold">{copy.output}</h2>
          {result.ok ? (
            <div className="flex flex-wrap gap-2">
              <CopyButton value={result.value} label={copy.copy} />
              <DownloadButton
                value={result.value}
                filename={`omnitools-${state.mode}.json`}
                label={copy.download}
                mimeType="application/json"
              />
            </div>
          ) : null}
        </div>
        {result.ok ? (
          <>
            <p className="text-xs font-semibold text-emerald-700">✓ {copy.valid}</p>
            <pre className="min-h-96 overflow-auto whitespace-pre rounded-2xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-6">
              {result.value}
            </pre>
          </>
        ) : (
          <ErrorNotice message={result.error} />
        )}
      </div>
    </div>
  );
}
