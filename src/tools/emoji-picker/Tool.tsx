import { useDeferredValue, useMemo, useState } from "react";
import messages from "./messages.json";
import { usePluginCapability } from "../../plugin-runtime/capabilities";
import { usePluginLocale } from "../../plugin-runtime/context";
import { EMOJIS, groupEmojis, searchEmojis, type EmojiInfo } from "./logic";

function EmojiButton({
  emoji,
  onCopy
}: {
  emoji: EmojiInfo;
  onCopy: (emoji: EmojiInfo) => void;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="group flex min-w-24 flex-col items-center gap-1 rounded-xl border border-slate-200 bg-white p-3 transition hover:border-brand-500 hover:bg-brand-50"
      title={`${emoji.title} · ${emoji.unicode}`}
      onClick={() => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1200);
        onCopy(emoji);
      }}
    >
      <span className="text-3xl leading-none">{emoji.emoji}</span>
      <span className="max-w-28 truncate text-[11px] text-slate-500 group-hover:text-brand-700">
        {copied ? "Copied" : emoji.name}
      </span>
    </button>
  );
}

export default function EmojiPickerTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const clipboard = usePluginCapability("clipboard.write");
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query);
  const results = useMemo(() => searchEmojis(deferred), [deferred]);
  const groups = useMemo(
    () => (deferred.trim() ? [{ group: zh ? "搜索结果" : "Search results", emojis: results }] : groupEmojis(EMOJIS)),
    [deferred, results, zh]
  );
  const copyEmoji = (emoji: EmojiInfo) => {
    void clipboard.request({ text: emoji.emoji, label: copy.copy });
  };

  return (
    <div className="space-y-5">
      <div className="panel space-y-2 p-5">
        <input
          className="field"
          value={query}
          placeholder={zh ? "搜索 emoji（例如 smile）…" : "Search emojis (e.g. smile)…"}
          onChange={(event) => setQuery(event.target.value)}
        />
        {clipboard.error ? <p className="text-sm text-rose-600">{clipboard.error}</p> : null}
      </div>
      {deferred.trim() && results.length === 0 ? (
        <div className="panel p-10 text-center text-slate-500">{zh ? "没有结果" : "No results"}</div>
      ) : null}
      {groups.map(({ group, emojis }) => (
        <section key={group} className="space-y-3" style={{ contentVisibility: "auto" }}>
          <h2 className="text-lg font-bold">{group}</h2>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10">
            {emojis.map((emoji) => (
              <EmojiButton key={emoji.emoji} emoji={emoji} onCopy={copyEmoji} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
