import { useEffect, useState } from "react";
import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, ErrorNotice, Field, LoadFileButton } from "../../plugin-runtime/ui";
import { hashText, type HashAlgorithm } from "./logic";

export default function HashTextTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const { state, setState } = usePluginShareState({ input: "OmniTools", algorithm: "SHA-256" as HashAlgorithm });
  const [digest, setDigest] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setError(null);
    hashText(state.input, state.algorithm)
      .then((value) => {
        if (active) setDigest(value);
      })
      .catch((failure: unknown) => {
        if (active) setError(failure instanceof Error ? failure.message : "Hashing failed");
      });
    return () => {
      active = false;
    };
  }, [state]);

  return (
    <div className="panel space-y-5 p-5">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_200px]">
        <div className="space-y-2">
          <Field label={copy.input}>
            <textarea
              className="field min-h-32 font-mono"
              value={state.input}
              onChange={(event) => setState({ ...state, input: event.target.value })}
            />
          </Field>
          <LoadFileButton
            label={copy.loadFile}
            onText={(input) => setState({ ...state, input })}
          />
        </div>
        <Field label={copy.algorithm}>
          <select
            className="field"
            value={state.algorithm}
            onChange={(event) => setState({ ...state, algorithm: event.target.value as HashAlgorithm })}
          >
            <option>SHA-1</option>
            <option>SHA-256</option>
            <option>SHA-512</option>
          </select>
        </Field>
      </div>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-bold">{copy.digest}</h2>
          {digest ? <CopyButton value={digest} label={copy.copy} /> : null}
        </div>
        {error ? (
          <ErrorNotice message={error} />
        ) : (
          <pre className="min-h-20 overflow-auto whitespace-pre-wrap break-all rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm">
            {digest || copy.calculating}
          </pre>
        )}
      </div>
    </div>
  );
}
