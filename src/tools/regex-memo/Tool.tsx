import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, DownloadButton } from "../../plugin-runtime/ui";
import { MarkdownMemo } from "../_shared/MarkdownMemo";
import { searchMarkdown } from "../_shared/markdownSearch";
import { REGEX_MEMO } from "./logic";

export default function RegexMemoTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({ query: "" });
  const result = searchMarkdown(REGEX_MEMO, state.query);
  return (
    <div className="space-y-4">
      <div className="panel flex flex-wrap items-end gap-3 p-4">
        <label className="min-w-64 flex-1 space-y-1 text-sm">
          <span className="font-semibold text-slate-700">{zh ? "搜索语法或说明" : "Search syntax or descriptions"}</span>
          <input
            className="field"
            value={state.query}
            placeholder={zh ? "例如 lookahead、边界…" : "e.g. lookahead, boundary…"}
            onChange={(event) => setState({ query: event.target.value })}
          />
        </label>
        <CopyButton value={result} label={copy.copy} />
        <DownloadButton
          value={result}
          filename="regex-memo.md"
          mimeType="text/markdown"
          label={copy.download}
        />
      </div>
      {result ? (
        <MarkdownMemo source={result} />
      ) : (
        <div className="panel p-8 text-center text-slate-500">
          {zh ? "没有匹配的正则语法。" : "No matching regular expression syntax."}
        </div>
      )}
    </div>
  );
}
