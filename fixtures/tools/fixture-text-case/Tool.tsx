import messages from "./messages.json";
import { usePluginLocale } from "../../../src/plugin-runtime/context";
import { usePluginShareState } from "../../../src/plugin-runtime/share";
import { CopyButton, Field } from "../../../src/plugin-runtime/ui";
import { transformCase, type CaseMode } from "./logic";

export default function FixtureTextCaseTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const { state, setState } = usePluginShareState<{ input: string; mode: CaseMode }>({
    input: "OmniTools",
    mode: "upper"
  });
  const result = transformCase(state.input, state.mode);
  return (
    <div className="panel space-y-4 p-5">
      <Field label={copy.input}>
        <textarea
          className="field min-h-32 font-mono"
          value={state.input}
          onChange={(event) => setState({ ...state, input: event.target.value })}
        />
      </Field>
      <div className="flex gap-2">
        <button
          type="button"
          className={state.mode === "upper" ? "button-primary" : "button-secondary"}
          onClick={() => setState({ ...state, mode: "upper" })}
        >
          {copy.upper}
        </button>
        <button
          type="button"
          className={state.mode === "lower" ? "button-primary" : "button-secondary"}
          onClick={() => setState({ ...state, mode: "lower" })}
        >
          {copy.lower}
        </button>
      </div>
      <div className="flex items-center justify-between">
        <h2 className="font-bold">{copy.result}</h2>
        <CopyButton value={result} label={copy.copy} />
      </div>
      <pre className="min-h-24 rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono">
        {result}
      </pre>
    </div>
  );
}
