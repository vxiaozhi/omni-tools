import { useState } from "react";
import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, DownloadButton, ErrorNotice, Field } from "../../plugin-runtime/ui";
import { compareBcrypt, hashBcrypt } from "./logic";

export default function BcryptTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({
    input: "",
    rounds: 10,
    compareInput: "",
    compareHash: ""
  });
  const [hashed, setHashed] = useState("");
  const [error, setError] = useState("");
  const [matched, setMatched] = useState<boolean | null>(null);

  const runHash = () => {
    setError("");
    try {
      setHashed(hashBcrypt(state.input, state.rounds));
    } catch (failure) {
      setHashed("");
      setError(failure instanceof Error ? failure.message : "Unable to hash");
    }
  };

  return (
    <div className="space-y-5">
      <section className="panel space-y-4 p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_180px]">
          <Field label={zh ? "待哈希文本" : "Text to hash"}>
            <input
              className="field font-mono"
              value={state.input}
              onChange={(event) => setState({ ...state, input: event.target.value })}
            />
          </Field>
          <Field label={zh ? "Salt rounds" : "Salt rounds"}>
            <input
              className="field"
              type="number"
              min={4}
              max={31}
              value={state.rounds}
              onChange={(event) => setState({ ...state, rounds: Number(event.target.value) })}
            />
          </Field>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="button-primary" onClick={runHash}>
            {zh ? "生成哈希" : "Hash"}
          </button>
          {hashed ? <CopyButton value={hashed} label={copy.copy} /> : null}
          {hashed ? (
            <DownloadButton value={hashed} filename="bcrypt-hash.txt" label={copy.download} />
          ) : null}
        </div>
        {error ? <ErrorNotice message={error} /> : null}
        {hashed ? <pre className="overflow-auto rounded-xl bg-slate-50 p-4 font-mono text-xs">{hashed}</pre> : null}
      </section>

      <section className="panel space-y-4 p-5">
        <h2 className="font-bold">{zh ? "比较文本与哈希" : "Compare text with hash"}</h2>
        <Field label={zh ? "待比较文本" : "Text to compare"}>
          <input
            className="field font-mono"
            value={state.compareInput}
            onChange={(event) => setState({ ...state, compareInput: event.target.value })}
          />
        </Field>
        <Field label={zh ? "哈希值" : "Hash"}>
          <textarea
            className="field min-h-24 font-mono text-xs"
            value={state.compareHash}
            onChange={(event) => {
              setState({ ...state, compareHash: event.target.value });
              setMatched(null);
            }}
          />
        </Field>
        <button
          type="button"
          className="button-secondary"
          onClick={() => setMatched(compareBcrypt(state.compareInput, state.compareHash))}
        >
          {zh ? "验证" : "Compare"}
        </button>
        {matched !== null ? (
          <p className={matched ? "font-bold text-emerald-700" : "font-bold text-rose-700"}>
            {matched ? (zh ? "匹配" : "Match") : zh ? "不匹配" : "No match"}
          </p>
        ) : null}
      </section>
    </div>
  );
}
