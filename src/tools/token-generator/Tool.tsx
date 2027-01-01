import { useMemo, useState } from "react";
import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, DownloadButton, Field } from "../../plugin-runtime/ui";
import { generateToken, type TokenOptions } from "./logic";

export default function TokenGeneratorTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const { state, setState } = usePluginShareState<TokenOptions>({
    length: 64,
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: false
  });
  const [generation, setGeneration] = useState(0);
  const token = useMemo(
    () => generateToken(state),
    // generation is the intentional entropy refresh.
    [generation, state]
  );
  const zh = locale === "zh";
  const toggle = (key: keyof TokenOptions) => (
    <label className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm">
      <span>
        {key === "uppercase"
          ? zh ? "大写字母" : "Uppercase"
          : key === "lowercase"
            ? zh ? "小写字母" : "Lowercase"
            : key === "numbers"
              ? zh ? "数字" : "Numbers"
              : zh ? "符号" : "Symbols"}
      </span>
      <input
        type="checkbox"
        checked={state[key] as boolean}
        onChange={(event) => setState({ ...state, [key]: event.target.checked })}
      />
    </label>
  );
  return (
    <div className="panel space-y-5 p-5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {toggle("uppercase")}
        {toggle("lowercase")}
        {toggle("numbers")}
        {toggle("symbols")}
      </div>
      <Field label={`${zh ? "长度" : "Length"} (${state.length})`}>
        <input
          className="field"
          type="range"
          min={1}
          max={512}
          value={state.length}
          onChange={(event) => setState({ ...state, length: Number(event.target.value) })}
        />
      </Field>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-bold">{copy.output}</h2>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="button-secondary" onClick={() => setGeneration((value) => value + 1)}>
            {zh ? "重新生成" : "Refresh"}
          </button>
          <CopyButton value={token} label={copy.copy} />
          <DownloadButton value={token} filename="token.txt" label={copy.download} />
        </div>
      </div>
      <textarea className="field min-h-32 font-mono" value={token} readOnly />
    </div>
  );
}
