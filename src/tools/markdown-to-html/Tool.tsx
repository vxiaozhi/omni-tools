import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, DownloadButton, Field } from "../../plugin-runtime/ui";
import { markdownToHtml } from "./logic";

export default function MarkdownToHtmlTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({ input: "# Hello\n\nWrite **Markdown** here." });
  const html = markdownToHtml(state.input);
  return (
    <div className="space-y-5">
      <section className="panel space-y-3 p-5">
        <Field label={zh ? "Markdown 输入" : "Markdown input"}>
          <textarea
            className="field min-h-56 font-mono text-xs leading-6"
            value={state.input}
            onChange={(event) => setState({ input: event.target.value })}
          />
        </Field>
        <div className="flex flex-wrap gap-2">
          <CopyButton value={html} label={copy.copy} />
          <DownloadButton value={html} filename="output.html" label={copy.download} mimeType="text/html" />
        </div>
      </section>
      <section className="panel space-y-3 p-5">
        <h2 className="font-bold">{zh ? "预览" : "Preview"}</h2>
        <div
          className="prose prose-slate max-w-none rounded-xl border border-slate-200 bg-white p-4"
          dangerouslySetInnerHTML={{ __html: html }}
        />
        <pre className="overflow-auto whitespace-pre-wrap break-all rounded-xl bg-slate-50 p-4 font-mono text-xs">{html}</pre>
      </section>
    </div>
  );
}
