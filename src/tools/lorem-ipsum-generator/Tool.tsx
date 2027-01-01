import { useMemo, useState } from "react";
import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, DownloadButton, Field } from "../../plugin-runtime/ui";
import { generateLoremIpsum, randomInt } from "./logic";

export default function LoremIpsumGeneratorTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({
    paragraphs: 1,
    sentenceMin: 3,
    sentenceMax: 8,
    wordMin: 8,
    wordMax: 15,
    startWithLorem: true,
    asHtml: false
  });
  const [nonce, setNonce] = useState(0);
  const text = useMemo(
    () =>
      generateLoremIpsum({
        paragraphCount: state.paragraphs,
        sentencePerParagraph: randomInt(state.sentenceMin, state.sentenceMax),
        wordCount: randomInt(state.wordMin, state.wordMax),
        startWithLoremIpsum: state.startWithLorem,
        asHtml: state.asHtml
      }),
    [
      state.paragraphs,
      state.sentenceMin,
      state.sentenceMax,
      state.wordMin,
      state.wordMax,
      state.startWithLorem,
      state.asHtml,
      nonce
    ]
  );

  return (
    <div className="panel mx-auto max-w-4xl space-y-5 p-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label={zh ? "段落数" : "Paragraphs"}>
          <input
            className="field"
            type="number"
            min={1}
            max={20}
            value={state.paragraphs}
            onChange={(event) =>
              setState({ ...state, paragraphs: Math.min(20, Math.max(1, Number(event.target.value))) })
            }
          />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label={zh ? "每段最少句子" : "Min sentences"}>
            <input
              className="field"
              type="number"
              min={1}
              max={50}
              value={state.sentenceMin}
              onChange={(event) => setState({ ...state, sentenceMin: Number(event.target.value) })}
            />
          </Field>
          <Field label={zh ? "每段最多句子" : "Max sentences"}>
            <input
              className="field"
              type="number"
              min={1}
              max={50}
              value={state.sentenceMax}
              onChange={(event) => setState({ ...state, sentenceMax: Number(event.target.value) })}
            />
          </Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label={zh ? "每句最少词数" : "Min words"}>
            <input
              className="field"
              type="number"
              min={1}
              max={50}
              value={state.wordMin}
              onChange={(event) => setState({ ...state, wordMin: Number(event.target.value) })}
            />
          </Field>
          <Field label={zh ? "每句最多词数" : "Max words"}>
            <input
              className="field"
              type="number"
              min={1}
              max={50}
              value={state.wordMax}
              onChange={(event) => setState({ ...state, wordMax: Number(event.target.value) })}
            />
          </Field>
        </div>
        <div className="flex flex-col justify-center gap-2 text-sm">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={state.startWithLorem}
              onChange={(event) => setState({ ...state, startWithLorem: event.target.checked })}
            />
            {zh ? "以 Lorem ipsum 开头" : "Start with Lorem ipsum"}
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={state.asHtml}
              onChange={(event) => setState({ ...state, asHtml: event.target.checked })}
            />
            {zh ? "输出 HTML" : "Output as HTML"}
          </label>
        </div>
      </div>
      <textarea className="field min-h-80 resize-y" readOnly value={text} />
      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" className="button-secondary" onClick={() => setNonce((value) => value + 1)}>
          {zh ? "重新生成" : "Refresh"}
        </button>
        <CopyButton value={text} label={copy.copy} />
        <DownloadButton
          value={text}
          filename={state.asHtml ? "lorem-ipsum.html" : "lorem-ipsum.txt"}
          mimeType={state.asHtml ? "text/html" : "text/plain"}
          label={copy.download}
        />
      </div>
    </div>
  );
}
