import { useMemo } from "react";
import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, ErrorNotice, Field } from "../../plugin-runtime/ui";
import { convertDateTime } from "./logic";

function ResultRow({
  label,
  value,
  copyLabel
}: {
  label: string;
  value: string | number;
  copyLabel: string;
}) {
  return (
    <div className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{label}</p>
        <p className="mt-1 break-all font-mono text-sm text-slate-800">{value}</p>
      </div>
      <CopyButton value={String(value)} label={copyLabel} />
    </div>
  );
}

export default function DateTimeConverterTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const { state, setState } = usePluginShareState({ input: "1700000000" });
  const result = useMemo(() => convertDateTime(state.input), [state.input]);
  return (
    <div className="panel space-y-5 p-5">
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-64 flex-1">
          <Field label={copy.input}>
            <input
              className="field font-mono"
              value={state.input}
              onChange={(event) => setState({ input: event.target.value })}
              placeholder="1700000000"
            />
          </Field>
        </div>
        <button
          type="button"
          className="button-secondary"
          onClick={() => setState({ input: String(Math.floor(Date.now() / 1000)) })}
        >
          {copy.now}
        </button>
      </div>
      {result.ok ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <ResultRow label={copy.iso} value={result.value.iso} copyLabel={copy.copy} />
          <ResultRow label={copy.utc} value={result.value.utc} copyLabel={copy.copy} />
          <ResultRow label={copy.local} value={result.value.local} copyLabel={copy.copy} />
          <ResultRow label={copy.seconds} value={result.value.epochSeconds} copyLabel={copy.copy} />
          <ResultRow
            label={copy.milliseconds}
            value={result.value.epochMilliseconds}
            copyLabel={copy.copy}
          />
        </div>
      ) : (
        <ErrorNotice message={copy.invalid} />
      )}
    </div>
  );
}
