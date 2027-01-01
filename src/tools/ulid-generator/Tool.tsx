import { useMemo, useState } from "react";
import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, DownloadButton, ErrorNotice, Field } from "../../plugin-runtime/ui";
import { generateUlids } from "./logic";

export default function UlidGeneratorTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({ count: 5 });
  const [generation, setGeneration] = useState(0);
  const valid = Number.isInteger(state.count) && state.count >= 1 && state.count <= 100;
  const values = useMemo(
    () => (valid ? generateUlids(state.count) : []),
    // generation is the intentional entropy refresh.
    [generation, state.count, valid]
  );
  const output = values.join("\n");
  return (
    <div className="panel space-y-5 p-5">
      <div className="flex flex-wrap items-end gap-3">
        <Field label={zh ? "数量" : "Count"}>
          <input
            className="field !w-36"
            type="number"
            min={1}
            max={100}
            value={state.count}
            onChange={(event) => setState({ count: Number(event.target.value) })}
          />
        </Field>
        <button
          type="button"
          className="button-primary"
          disabled={!valid}
          onClick={() => setGeneration((value) => value + 1)}
        >
          {zh ? "生成" : "Generate"}
        </button>
      </div>
      {!valid ? (
        <ErrorNotice message={zh ? "请输入 1 到 100。" : "Choose a count between 1 and 100."} />
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-bold">{copy.output}</h2>
            <div className="flex flex-wrap gap-2">
              <CopyButton value={output} label={copy.copy} />
              <DownloadButton value={output} filename="ulids.txt" label={copy.download} />
            </div>
          </div>
          <pre className="min-h-48 rounded-2xl bg-slate-50 p-4 font-mono text-sm leading-7">{output}</pre>
        </>
      )}
    </div>
  );
}
