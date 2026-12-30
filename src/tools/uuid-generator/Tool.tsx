import { useMemo, useState } from "react";
import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, DownloadButton, ErrorNotice, Field } from "../../plugin-runtime/ui";
import { generateUuids } from "./logic";

export default function UuidGeneratorTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const { state, setState } = usePluginShareState({ count: 5 });
  const [generation, setGeneration] = useState(0);
  const valid = Number.isInteger(state.count) && state.count >= 1 && state.count <= 100;
  const values = useMemo(
    () => (valid ? generateUuids(state.count) : []),
    // generation is an intentional entropy reset.
    [generation, state.count, valid]
  );
  return (
    <div className="panel space-y-5 p-5">
      <div className="flex flex-wrap items-end gap-3">
        <Field label={copy.count}>
          <input
            className="field !w-36"
            type="number"
            min={1}
            max={100}
            value={state.count}
            onChange={(event) => setState({ count: Number(event.target.value) })}
          />
        </Field>
        <button type="button" className="button-primary" disabled={!valid} onClick={() => setGeneration((value) => value + 1)}>
          {copy.generate}
        </button>
      </div>
      {!valid ? (
        <ErrorNotice message={copy.invalid} />
      ) : (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-bold">{copy.result}</h2>
            <div className="flex flex-wrap gap-2">
              <CopyButton value={values.join("\n")} label={copy.copy} />
              <DownloadButton
                value={values.join("\n")}
                filename="omnitools-uuids.txt"
                label={copy.download}
              />
            </div>
          </div>
          <pre className="max-h-96 overflow-auto whitespace-pre rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm leading-7">
            {values.join("\n")}
          </pre>
        </div>
      )}
    </div>
  );
}
