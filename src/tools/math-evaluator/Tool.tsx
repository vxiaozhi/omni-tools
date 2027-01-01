import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, ErrorNotice, Field } from "../../plugin-runtime/ui";
import { evaluateMath } from "./logic";

export default function MathEvaluatorTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({ expression: "2*sqrt(6)" });
  const result = evaluateMath(state.expression);
  return (
    <div className="panel mx-auto max-w-3xl space-y-5 p-5">
      <Field label={zh ? "数学表达式" : "Math expression"}>
        <textarea
          className="field min-h-24 font-mono text-base"
          value={state.expression}
          placeholder={zh ? "例如 2*sqrt(6)…" : "Your math expression (ex: 2*sqrt(6))…"}
          spellCheck={false}
          onChange={(event) => setState({ expression: event.target.value })}
        />
      </Field>
      {result.ok && result.value ? (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div>
            <p className="text-sm text-slate-500">{zh ? "结果" : "Result"}</p>
            <output className="mt-1 block break-all font-mono text-2xl font-semibold">{result.value}</output>
          </div>
          <CopyButton value={result.value} label={copy.copy} />
        </div>
      ) : null}
      {!result.ok ? <ErrorNotice message={result.error} /> : null}
    </div>
  );
}
