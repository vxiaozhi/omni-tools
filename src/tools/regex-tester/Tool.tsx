import { render } from "@regexper/render";
import { useEffect, useRef, useState } from "react";
import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, ErrorNotice, Field } from "../../plugin-runtime/ui";
import { buildRegexFlags, generateRegexSample, matchRegex, validateRegex } from "./logic";

export default function RegexTesterTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({
    regex: "(?<word>[a-z]+)-(?<number>\\d+)",
    text: "item-42\nother-7",
    global: true,
    ignoreCase: false,
    multiline: false,
    dotAll: false,
    unicode: true,
    unicodeSets: false
  });
  const diagramRef = useRef<HTMLDivElement>(null);
  const [diagramError, setDiagramError] = useState("");
  const flags = buildRegexFlags(state);
  const validationError = validateRegex(state.regex, state);
  const matches = validationError ? [] : matchRegex(state.regex, state.text, flags);
  const sample = validationError ? "" : generateRegexSample(state.regex);

  useEffect(() => {
    const container = diagramRef.current;
    if (!container) return;
    container.replaceChildren();
    setDiagramError("");
    if (!state.regex || validationError) return;
    let active = true;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    void render(state.regex, svg)
      .then(() => {
        if (active) container.appendChild(svg);
      })
      .catch((error) => {
        if (active) setDiagramError(error instanceof Error ? error.message : "Unable to render diagram");
      });
    return () => {
      active = false;
    };
  }, [state.regex, validationError]);

  const flagOptions = [
    ["global", "g", zh ? "全局搜索" : "Global search"],
    ["ignoreCase", "i", zh ? "忽略大小写" : "Case-insensitive"],
    ["multiline", "m", zh ? "多行模式" : "Multiline"],
    ["dotAll", "s", zh ? "单行模式" : "Singleline"],
    ["unicode", "u", "Unicode"],
    ["unicodeSets", "v", "Unicode Sets"]
  ] as const;

  return (
    <div className="space-y-5">
      <section className="panel space-y-4 p-5">
        <Field label={zh ? "正则表达式" : "Regex to test"}>
          <textarea
            className="field min-h-24 font-mono text-xs"
            value={state.regex}
            placeholder={zh ? "输入正则表达式…" : "Put the regex to test"}
            spellCheck={false}
            onChange={(event) => setState({ ...state, regex: event.target.value })}
          />
        </Field>
        {validationError ? <ErrorNotice message={validationError} /> : null}
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {flagOptions.map(([key, flag, label]) => (
            <label key={key} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={state[key]}
                onChange={(event) =>
                  setState({
                    ...state,
                    [key]: event.target.checked,
                    ...(key === "unicode" && event.target.checked ? { unicodeSets: false } : {}),
                    ...(key === "unicodeSets" && event.target.checked ? { unicode: false } : {})
                  })
                }
              />
              {label} <code>{flag}</code>
            </label>
          ))}
        </div>
        <p className="font-mono text-xs text-slate-500">/{state.regex}/{flags}</p>
        <Field label={zh ? "待匹配文本" : "Text to match"}>
          <textarea
            className="field min-h-40 font-mono text-xs"
            value={state.text}
            placeholder={zh ? "输入需要匹配的文本…" : "Put the text to match"}
            spellCheck={false}
            onChange={(event) => setState({ ...state, text: event.target.value })}
          />
        </Field>
      </section>
      <section className="panel space-y-4 p-5">
        <h2 className="font-bold">{zh ? `匹配结果（${matches.length}）` : `Matches (${matches.length})`}</h2>
        {validationError ? null : matches.length === 0 ? (
          <p className="text-sm text-slate-500">{zh ? "没有匹配项。" : "No match."}</p>
        ) : (
          <div className="space-y-3">
            {matches.map((match, index) => (
              <article key={`${match.index}-${index}`} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="flex items-center justify-between gap-3">
                  <code className="font-mono text-sm font-semibold">{match.value || "(empty match)"}</code>
                  <span className="text-xs text-slate-500">
                    {zh ? "索引" : "Index"} {match.index}
                  </span>
                </div>
                {match.captures.length || match.groups.length ? (
                  <ul className="mt-2 space-y-1 font-mono text-xs text-slate-600">
                    {[...match.captures, ...match.groups].map((capture) => (
                      <li key={`${capture.name}-${capture.start}`}>
                        {capture.name} = {capture.value} [{capture.start} - {capture.end}]
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
          </div>
        )}
      </section>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <section className="panel space-y-3 p-5">
          <h2 className="font-bold">{zh ? "示例匹配文本" : "Sample matching text"}</h2>
          <pre className="min-h-20 whitespace-pre-wrap break-all rounded-xl bg-slate-50 p-3 font-mono text-xs">
            {sample || (zh ? "无法生成示例" : "Unable to generate a sample")}
          </pre>
          {sample ? <CopyButton value={sample} label={copy.copy} /> : null}
        </section>
        <section className="panel space-y-3 overflow-auto p-5">
          <h2 className="font-bold">{zh ? "正则铁路图" : "Regex diagram"}</h2>
          {diagramError ? <ErrorNotice message={diagramError} /> : null}
          <div ref={diagramRef} className="min-h-32 overflow-auto [&_svg]:h-auto [&_svg]:max-w-none" />
        </section>
      </div>
    </div>
  );
}
