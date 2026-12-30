import { useMemo } from "react";
import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, DownloadButton, ErrorNotice, Field } from "../../plugin-runtime/ui";
import { transformBase64, type Base64Mode } from "./logic";

export default function Base64Tool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const { state, setState } = usePluginShareState<{ input: string; mode: Base64Mode }>({
    input: "OmniTools 本地计算",
    mode: "encode"
  });
  const result = useMemo(() => transformBase64(state.input, state.mode), [state]);
  return (
    <div className="panel grid grid-cols-1 gap-5 p-5 lg:grid-cols-2">
      <Field label={copy.input}>
        <textarea
          className="field min-h-56 font-mono"
          value={state.input}
          onChange={(event) => setState({ ...state, input: event.target.value })}
        />
      </Field>
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <button type="button" className={state.mode === "encode" ? "button-primary" : "button-secondary"} onClick={() => setState({ ...state, mode: "encode" })}>
            {copy.encode}
          </button>
          <button type="button" className={state.mode === "decode" ? "button-primary" : "button-secondary"} onClick={() => setState({ ...state, mode: "decode" })}>
            {copy.decode}
          </button>
        </div>
        <div className="flex items-center justify-between">
          <h2 className="font-bold">{copy.result}</h2>
          {result.ok ? (
            <div className="flex flex-wrap gap-2">
              <CopyButton value={result.value} label={copy.copy} />
              <DownloadButton
                value={result.value}
                filename={`omnitools-base64-${state.mode}.txt`}
                label={copy.download}
              />
            </div>
          ) : null}
        </div>
        {result.ok ? (
          <pre className="min-h-56 overflow-auto whitespace-pre-wrap break-all rounded-2xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm">
            {result.value}
          </pre>
        ) : (
          <ErrorNotice message={result.error} />
        )}
      </div>
    </div>
  );
}
